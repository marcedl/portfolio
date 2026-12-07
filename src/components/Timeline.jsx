import { useEffect, useMemo, useState } from 'react'
import * as d3 from 'd3'
import { roles } from '../data'
import { useSize, useInView } from '../hooks'

const LANES = [
  { id: 'ops', label: 'Quality & compliance' },
  { id: 'data', label: 'Data & AI' },
]
const NOW = 2026.95

// step: when the page drives the timeline by scroll, the index of the role reached so far.
export default function Timeline({ step = null }) {
  const [sizeRef, { width }] = useSize()
  const [viewRef, inView] = useInView(0.3)
  const [picked, setPicked] = useState(roles.length - 1)
  const scrolly = step !== null

  // A new scroll step takes over from whatever was hovered.
  useEffect(() => {
    if (scrolly) setPicked(step)
  }, [scrolly, step])

  const active = picked
  const setActive = setPicked
  const shown = (i) => (scrolly ? i <= step : inView)

  const compact = width < 640
  const margin = { top: 28, right: 16, bottom: 34, left: compact ? 12 : 150 }
  const laneH = compact ? 46 : 54
  const height = margin.top + laneH * 2 + 36 + margin.bottom

  const x = useMemo(
    () =>
      d3
        .scaleLinear()
        .domain([2014, NOW])
        .range([margin.left, Math.max(margin.left + 10, width - margin.right)]),
    [width, margin.left, margin.right],
  )
  const laneY = (lane) => margin.top + (lane === 'ops' ? 0 : laneH + 36)
  const ticks = compact ? [2014, 2018, 2022, 2026] : d3.range(2014, 2027, 2)

  const ops = roles.filter((r) => r.lane === 'ops').at(-1)
  const firstData = roles.find((r) => r.lane === 'data')
  const firstDataIndex = roles.indexOf(firstData)
  const bridgeOn = scrolly ? step >= firstDataIndex : inView
  const bridge =
    width > 0
      ? `M${x(ops.end)},${laneY('ops') + laneH / 2}
         C${x(ops.end) + 40},${laneY('ops') + laneH / 2}
          ${x(firstData.start) - 40},${laneY('data') + laneH / 2}
          ${x(firstData.start) + 2},${laneY('data') + laneH / 2}`
      : ''

  const role = roles[active]

  return (
    <div className="timeline" ref={viewRef}>
      <div ref={sizeRef} className="timeline-chart">
        {width > 0 && (
          <svg width={width} height={height} role="img" aria-label="Career timeline from 2014 to today">
            {ticks.map((t) => (
              <g key={t} transform={`translate(${x(t)},0)`}>
                <line className="grid" y1={margin.top - 10} y2={height - margin.bottom + 4} />
                <text className="tick" y={height - 10} textAnchor="middle">
                  {t}
                </text>
              </g>
            ))}

            {!compact &&
              LANES.map((l) => (
                <text key={l.id} className="lane-label" x={0} y={laneY(l.id) + laneH / 2 + 5}>
                  {l.label}
                </text>
              ))}

            <path className={`bridge ${bridgeOn ? 'drawn' : ''}`} d={bridge} pathLength="1" />

            {roles.map((r, i) => {
              const x0 = x(r.start)
              const x1 = x(Math.min(r.end, NOW))
              const y = laneY(r.lane)
              const selected = i === active
              return (
                <g
                  key={r.title}
                  className={`role-bar lane-${r.lane} ${selected ? 'selected' : ''} ${shown(i) ? '' : 'pending'}`}
                  tabIndex={0}
                  role="button"
                  aria-pressed={selected}
                  aria-label={`${r.title}, ${r.start} to ${r.end > 2026 ? 'present' : r.end}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setActive(i))}
                >
                  <rect
                    x={x0 + 1.5}
                    y={y + 6}
                    width={Math.max(4, x1 - x0 - 3)}
                    height={laneH - 12}
                    rx={(laneH - 12) / 2}
                    style={{
                      transform: shown(i) ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: `${x0}px 0`,
                      transitionDelay: scrolly ? '0ms' : `${i * 110}ms`,
                    }}
                  />
                </g>
              )
            })}

            <g transform={`translate(${x(NOW)},${margin.top - 14})`}>
              <text className="tick now" textAnchor="end">
                today
              </text>
            </g>
          </svg>
        )}
      </div>

      <div className="role-detail" key={active} aria-live="polite">
        {scrolly && (
          <p className="role-step">
            {active + 1} / {roles.length}
          </p>
        )}
        <p className="role-years">
          {role.start}–{role.end > 2026 ? 'present' : role.end}
        </p>
        <h3>{role.title}</h3>
        <p className="role-org">{role.org}</p>
        <ul>
          {role.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
