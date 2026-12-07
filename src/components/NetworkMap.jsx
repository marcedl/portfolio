import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
import { roles } from '../data'
import { useSize, usePrefersReducedMotion } from '../hooks'

const land = feature(world, world.objects.countries)

// [lon, lat]. Mexico sites and the global network are illustrative positions, not exact facilities.
const HQ = { name: 'Monterrey', at: [-100.31, 25.67] }
const MX = [
  [-97.1, 18.85], [-99.65, 19.29], [-103.35, 20.67], [-109.43, 27.07], [-116.63, 32.57], [-105.48, 28.27],
]
const USA = { name: 'USA', at: [-96, 37.5] }
const AMS = { name: 'Amsterdam', at: [4.9, 52.37] }
const GLOBAL = [
  [-0.1, 51.5], [2.35, 48.85], [-3.7, 40.4], [12.5, 41.9], [16.4, 48.2], [21, 52.2], [19, 47.5], [26.1, 44.4],
  [23.7, 37.98], [-9.14, 38.7], [10.75, 59.9], [24.9, 60.2], [13.4, 52.5], [8.5, 47.4], [-6.26, 53.35],
  [3.4, 6.45], [7.5, 9.05], [-0.2, 5.6], [38.7, 9.0], [15.3, -4.3], [36.8, -1.3], [31.0, -29.9], [28.0, -26.2],
  [-17.4, 14.7], [13.2, -8.8], [-7.6, 33.6], [47.5, -18.9],
  [106.7, 10.8], [103.8, 1.35], [100.5, 13.75], [121, 14.6], [106.8, -6.2], [114.1, 22.3], [116.4, 39.9],
  [139.7, 35.7], [127, 37.5], [77.2, 28.6], [72.9, 19.1], [151.2, -33.9], [174.8, -36.85],
  [-46.6, -23.55], [-43.2, -22.9], [-58.4, -34.6], [-79.5, 9.0], [-77.0, -12.05], [-74.1, 4.7], [-70.65, -33.45],
  [-66.9, 10.5], [-84.1, 9.9], [-90.5, 14.6],
]

const START = 2014
const END = 2026.95
const DURATION = 9000

function roleAt(year) {
  return roles.find((r) => year >= r.start && year < r.end) ?? roles.at(-1)
}

export default function NetworkMap() {
  const [wrapRef, { width, height }] = useSize()
  const svgRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const [year, setYear] = useState(reduced ? END : START)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (!width || !height) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const compact = width < 700
    const projection = d3.geoNaturalEarth1()
    const frame = {
      type: 'MultiPoint',
      coordinates: compact ? [[-114, 8], [12, 56]] : [[-122, -36], [48, 60]],
    }
    projection.fitExtent(
      [
        [compact ? 12 : Math.max(width * 0.44, 560), 24],
        [width - 12, height - 24],
      ],
      frame,
    )
    const path = d3.geoPath(projection)
    const P = (lonlat) => projection(lonlat)

    svg.append('path').attr('class', 'm-land').attr('d', path(land))

    const arc = (a, b, lift = 0.25) => {
      const [x1, y1] = P(a)
      const [x2, y2] = P(b)
      const mx = (x1 + x2) / 2
      const my = (y1 + y2) / 2
      const d = Math.hypot(x2 - x1, y2 - y1)
      return `M${x1},${y1} Q${mx},${my - d * lift} ${x2},${y2}`
    }

    // Each flow becomes visible at a given year.
    const flows = [
      ...MX.map((p, i) => ({ d: arc(HQ.at, p, 0.3), at: 2016 + i * 0.35, kind: 'ops' })),
      { d: arc(HQ.at, USA.at, 0.3), at: 2019.3, kind: 'ops' },
      { d: arc(HQ.at, AMS.at, 0.22), at: 2022, kind: 'global' },
      ...GLOBAL.map((p, i) => ({ d: arc(AMS.at, p, 0.18), at: 2022.3 + (i % 17) * 0.09, kind: 'global' })),
      { d: arc(AMS.at, HQ.at, -0.18), at: 2024, kind: 'data' },
    ]

    const flowSel = svg
      .append('g')
      .selectAll('path')
      .data(flows)
      .join('path')
      .attr('class', (d) => `m-flow ${d.kind}`)
      .attr('d', (d) => d.d)
      .attr('pathLength', 1)

    const dots = [
      ...MX.map((p) => ({ p, at: 2016, r: 2.6, cls: 'site' })),
      ...GLOBAL.map((p, i) => ({ p, at: 2022.3 + (i % 17) * 0.09, r: 2.2, cls: 'site' })),
      { p: USA.at, at: 2019.3, r: 3.5, cls: 'hub' },
      { p: AMS.at, at: 2022, r: 5, cls: 'hub' },
      { p: HQ.at, at: START, r: 6, cls: 'home' },
    ]
    const dotSel = svg
      .append('g')
      .selectAll('circle')
      .data(dots)
      .join('circle')
      .attr('class', (d) => `m-dot ${d.cls}`)
      .attr('cx', (d) => P(d.p)[0])
      .attr('cy', (d) => P(d.p)[1])
      .attr('r', (d) => d.r)

    const pulse = svg
      .append('circle')
      .attr('class', 'm-pulse')
      .attr('cx', P(HQ.at)[0])
      .attr('cy', P(HQ.at)[1])
      .attr('r', 6)

    const labels = [
      { ...HQ, dx: compact ? 0 : -12, dy: compact ? -12 : 4, anchor: compact ? 'middle' : 'end', when: START },
      { ...USA, dx: 0, dy: -12, anchor: 'middle', when: 2019.3 },
      { ...AMS, dx: compact ? -10 : 10, dy: -10, anchor: compact ? 'end' : 'start', when: 2022 },
    ]
    const labelSel = svg
      .append('g')
      .selectAll('text')
      .data(labels)
      .join('text')
      .attr('class', 'm-label')
      .attr('x', (d) => P(d.at)[0] + d.dx)
      .attr('y', (d) => P(d.at)[1] + d.dy)
      .attr('text-anchor', (d) => d.anchor)
      .text((d) => d.name)

    const draw = (y) => {
      flowSel.classed('on', (d) => y >= d.at)
      dotSel.classed('on', (d) => y >= d.at)
      labelSel.classed('on', (d) => y >= d.when)
    }

    if (reduced) {
      draw(END)
      setYear(END)
      return
    }

    draw(START)
    setYear(START)
    let last = -1
    const t = d3.timer((elapsed) => {
      const k = Math.min(1, elapsed / DURATION)
      const y = START + (END - START) * d3.easeCubicInOut(k)
      draw(y)
      const shown = Math.floor(y)
      if (shown !== last) {
        last = shown
        setYear(y)
      }
      if (k === 1) {
        setYear(END)
        t.stop()
      }
    })

    // Gentle heartbeat on home base once everything is drawn.
    let beat
    const startBeat = setTimeout(() => {
      beat = d3.interval(() => {
        pulse.classed('beat', false)
        void pulse.node().getBoundingClientRect()
        pulse.classed('beat', true)
      }, 2400)
    }, DURATION)

    return () => {
      t.stop()
      beat?.stop()
      clearTimeout(startBeat)
    }
  }, [width, height, reduced, run])

  const role = roleAt(year)
  const finished = year >= END

  return (
    <div className="map" ref={wrapRef}>
      <svg ref={svgRef} width={width} height={height} role="img" aria-label="Map of a career that grew from Monterrey to Mexico's breweries, the USA and a global network managed from Amsterdam" />
      <div className="map-caption" aria-live="polite">
        <span className="map-year">{finished ? 'Today' : Math.floor(year)}</span>
        <span className="map-role">{role.title}</span>
        {finished && !reduced && (
          <button className="replay" onClick={() => setRun((n) => n + 1)}>
            Replay the journey
          </button>
        )}
      </div>
      <p className="map-note">Site positions are illustrative.</p>
    </div>
  )
}
