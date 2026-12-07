import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { skills } from '../data'
import { useSize, usePrefersReducedMotion } from '../hooks'

// Force graph linking projects to the skills they use.
// Hovering a node (or a project card outside) highlights its neighbourhood.
export default function ProjectGraph({ projects, activeId, onActivate }) {
  const [wrapRef, { width, height }] = useSize()
  const svgRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const onActivateRef = useRef(onActivate)
  onActivateRef.current = onActivate

  const key = projects.map((p) => p.id).join(',')

  useEffect(() => {
    if (!width || !height) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const usedSkills = new Set(projects.flatMap((p) => p.skills))
    const nodes = [
      ...projects.map((p) => ({ id: p.id, label: p.name.split(' — ')[0], type: 'project', kind: p.kind })),
      ...skills.filter((s) => usedSkills.has(s.id)).map((s) => ({ id: s.id, label: s.label, type: 'skill' })),
    ]
    const links = projects.flatMap((p) => p.skills.map((s) => ({ source: p.id, target: s })))

    const compact = width < 480
    const pr = compact ? 9 : 12

    const sim = d3
      .forceSimulation(nodes)
      .force('link', d3.forceLink(links).id((d) => d.id).distance(compact ? 70 : 110).strength(0.5))
      .force('charge', d3.forceManyBody().strength(compact ? -260 : -480))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide((d) => (d.type === 'project' ? Math.max(pr + 30, d.label.length * 3.6) : 38)).iterations(2))
      .force('x', d3.forceX(width / 2).strength(0.02))
      .force('y', d3.forceY(height / 2).strength(0.05))

    const link = svg.append('g').attr('class', 'g-links').selectAll('line').data(links).join('line')

    const node = svg
      .append('g')
      .selectAll('g')
      .data(nodes)
      .join('g')
      .attr('class', (d) => `g-node ${d.type} kind-${(d.kind || '').toLowerCase()}`)
      .on('pointerenter', (_, d) => {
        if (d.type === 'project') onActivateRef.current(d.id)
        else highlightSkill(d.id)
      })
      .on('pointerleave', (_, d) => {
        if (d.type === 'skill') highlightSkill(null)
      })
      .call(
        d3
          .drag()
          .on('start', (e, d) => {
            if (!e.active) sim.alphaTarget(0.2).restart()
            d.fx = d.x
            d.fy = d.y
          })
          .on('drag', (e, d) => {
            d.fx = e.x
            d.fy = e.y
          })
          .on('end', (e, d) => {
            if (!e.active) sim.alphaTarget(0)
            d.fx = null
            d.fy = null
          }),
      )

    node
      .append('circle')
      .attr('r', (d) => (d.type === 'project' ? pr : 5))

    node
      .append('text')
      .attr('dy', (d) => (d.type === 'project' ? pr + 15 : -10))
      .attr('text-anchor', 'middle')
      .text((d) => d.label)

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
    const render = () => {
      for (const n of nodes) {
        const half = n.type === 'project' ? Math.max(40, n.label.length * 3.6) : 50
        n.x = clamp(n.x, half + 8, width - half - 8)
        n.y = clamp(n.y, 30, height - (n.type === 'project' ? 40 : 20))
      }
      link
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y)
      node.attr('transform', (d) => `translate(${d.x},${d.y})`)
    }

    if (reduced) {
      sim.stop()
      for (let i = 0; i < 300; i++) sim.tick()
      render()
    } else {
      sim.on('tick', render)
    }

    function highlightSkill(skillId) {
      if (!skillId) {
        svg.classed('has-focus', false)
        node.classed('focus', false)
        link.classed('focus', false)
        return
      }
      const owners = new Set(links.filter((l) => l.target.id === skillId).map((l) => l.source.id))
      svg.classed('has-focus', true)
      node.classed('focus', (d) => d.id === skillId || owners.has(d.id))
      link.classed('focus', (l) => l.target.id === skillId)
    }

    svgRef.current.__links = links
    return () => sim.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height, key, reduced])

  // Highlight driven from outside (project cards).
  useEffect(() => {
    const svg = d3.select(svgRef.current)
    const links = svgRef.current?.__links
    if (!links) return
    if (!activeId) {
      svg.classed('has-focus', false)
      svg.selectAll('.g-node').classed('focus', false)
      svg.selectAll('.g-links line').classed('focus', false)
      return
    }
    const mine = new Set(links.filter((l) => l.source.id === activeId).map((l) => l.target.id))
    svg.classed('has-focus', true)
    svg.selectAll('.g-node').classed('focus', (d) => d.id === activeId || mine.has(d.id))
    svg.selectAll('.g-links line').classed('focus', (l) => l.source.id === activeId)
  }, [activeId, width, height, key])

  return (
    <div className="graph" ref={wrapRef}>
      <svg ref={svgRef} width={width} height={height} role="img" aria-label="Network of projects and the skills they use" />
    </div>
  )
}
