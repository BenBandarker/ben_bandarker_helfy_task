import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import TaskItem from './TaskItem.jsx'

export default function TaskList({ tasks = [], loading, onEdit, onDelete, onToggle }) {
  const L = tasks.length

  if (loading && L === 0) {
    return <section className="task-list"><div className="empty">Loading…</div></section>
  }
  if (L === 0) {
    return <section className="task-list"><div className="empty">No tasks yet — add your first task.</div></section>
  }

  // Build slides with clones for infinite loop
  const slides = useMemo(() => {
    if (L === 1) {
      const t = tasks[0]
      return [t, t, t] // [clone, real, clone]
    }
    const first = tasks[0]
    const last  = tasks[L - 1]
    return [last, ...tasks, first] // [clone(last), ...real..., clone(first)]
  }, [tasks, L])

  const START = 1 // first real slide
  const [index, setIndex] = useState(START)
  const [noTransition, setNoTransition] = useState(false)
  const [animating, setAnimating] = useState(false) // NEW: lock while animating

  const activeCardRef = useRef(null)
  const [cardW, setCardW] = useState(0)

  useEffect(() => {
    const measure = () => { if (activeCardRef.current) setCardW(activeCardRef.current.clientWidth) }
    measure()
    const ro = new ResizeObserver(measure)
    if (activeCardRef.current) ro.observe(activeCardRef.current)
    return () => ro.disconnect()
  }, [slides])

  const offset = useMemo(() => {
    const w = cardW || 1
    return -index * (w + 12) // include 12px gap
  }, [index, cardW])

  const goNext = useCallback(() => {
    if (animating) return
    setAnimating(true)
    setNoTransition(false)
    setIndex(i => i + 1)
  }, [animating])

  const goPrev = useCallback(() => {
    if (animating) return
    setAnimating(true)
    setNoTransition(false)
    setIndex(i => i - 1)
  }, [animating])

  const handleTransitionEnd = useCallback((e) => {
    // Ensure we react only to transform transition of the track
    if (e?.propertyName && e.propertyName !== 'transform') return

    const lastClone = slides.length - 1

    if (index === lastClone) {
      // at trailing clone -> snap to first real
      setNoTransition(true)
      setIndex(START)
      // next frame turn transitions back on and release lock
      requestAnimationFrame(() => {
        requestAnimationFrame(() => { setNoTransition(false); setAnimating(false) })
      })
    } else if (index === 0) {
      // at leading clone -> snap to last real
      setNoTransition(true)
      setIndex(L)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => { setNoTransition(false); setAnimating(false) })
      })
    } else {
      // normal slide end
      setAnimating(false)
    }
  }, [index, slides.length, L])

  // Re-anchor on list length change
  useEffect(() => {
    setNoTransition(true)
    setIndex(START)
    setAnimating(false) // reset lock as well
  }, [L])

  return (
    <section className="task-list carousel">
      <div className="carousel-viewport" style={{ overflow: 'hidden' }}>
        <div
          className="carousel-track"
          onTransitionEnd={handleTransitionEnd}
          style={{
            display: 'flex',
            gap: 12,
            transform: `translateX(${offset}px)`,
            transition: noTransition ? 'none' : 'transform 280ms ease',
            willChange: 'transform'
          }}
        >
          {slides.map((t, i) => (
            <div
              key={`card-${i}-${t.id ?? 'single'}`}
              className="carousel-card"
              ref={i === index ? activeCardRef : null}
              style={{ flex: '0 0 auto' }}
            >
              <TaskItem task={t} onEdit={onEdit} onDelete={onDelete} onToggle={onToggle} />
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-controls" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
        <button type="button" onClick={goPrev} aria-label="Previous" disabled={animating}>‹ Prev</button>
        <div className="muted">
          {L === 1 ? '1 / 1' : `${((index - 1 + L) % L) + 1} / ${L}`}
        </div>
        <button type="button" onClick={goNext} aria-label="Next" disabled={animating}>Next ›</button>
      </div>
    </section>
  )
}
