import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import TaskItem from './TaskItem.jsx'

export default function TaskList({ tasks = [], loading, onEdit, onDelete, onToggle }) {
  const L = tasks.length

  // Loading/Empty States
  if (loading && L === 0) {
    return <section className="task-list"><div className="empty">Loading…</div></section>
  }
  if (L === 0) {
    return <section className="task-list"><div className="empty">No tasks yet — add your first task.</div></section>
  }
  if (L === 1) {
    // 1 Item - no need for carousel
    return (
      <section className="task-list">
        <div className="carousel-track" style={{ transform: 'translateX(0)' }}>
          <div className="carousel-card">
            <TaskItem task={tasks[0]} onEdit={onEdit} onDelete={onDelete} onToggle={onToggle} />
          </div>
        </div>
      </section>
    )
  }

  // 2+ Items - carousel
  const trackRef = useRef(null)
  const cardRef = useRef(null)
  const [step, setStep] = useState(360)

  useEffect(() => {
    const measure = () => {
      const card = cardRef.current
      const track = trackRef.current
      if (!card || !track) return
      const rect = card.getBoundingClientRect()
      const styles = getComputedStyle(track)
      const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0
      const s = rect.width + gap
      if (Number.isFinite(s) && s > 0) setStep(s)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    return () => ro.disconnect()
  }, [])

  // ==== Infinite Scroll Part (windowing + snap-to-center) ====
  // Logical center in the original array
  const [centerIndex, setCenterIndex] = useState(0)
  // Temporary shift during animation (-1/0/+1)
  const [shift, setShift] = useState(0)
  const shiftRef = useRef(0)
  useEffect(() => { shiftRef.current = shift }, [shift])

  // Animation management + “locking” until the end of the movement
  const [anim, setAnim] = useState(true)
  const [moving, setMoving] = useState(false)

  // Dynamic window size: always odd, at least 3; for L=2 we use 3
  const WIN = useMemo(() => {
    const base = 5
    const makeOdd = (n) => (n % 2 ? n : n + 1)
    return Math.min(base, Math.max(3, makeOdd(L)))
  }, [L])
  const HALF = Math.floor(WIN / 2)

  const norm = (i) => ((i % L) + L) % L
  const taskAt = useCallback((i) => tasks[norm(i)], [tasks, L])

  const slots = useMemo(() => {
    const items = []
    for (let j = -HALF; j <= HALF; j++) items.push(taskAt(centerIndex + j))
    return items
  }, [centerIndex, HALF, taskAt])

  // TranslateX value: always keep the center card in the center
  const translate = -(HALF + shift) * step

  // At the end of the transition: fix new center without transition → no “jump”
  const onTransitionEnd = (e) => {
    if (e.target !== trackRef.current) return
    const s = shiftRef.current
    if (s !== 0) {
      const nextCenter = norm(centerIndex + s)
      setAnim(false)
      setCenterIndex(nextCenter)
      setShift(0)
      requestAnimationFrame(() => {
        setAnim(true)
        setMoving(false)
      })
    } else {
      setMoving(false)
    }
  }

  const goNext = useCallback(() => {
    if (moving) return
    setMoving(true)
    setShift(1)
  }, [moving])

  const goPrev = useCallback(() => {
    if (moving) return
    setMoving(true)
    setShift(-1)
  }, [moving])

  // Pointer drag/swipe support
  const startX = useRef(0)
  const dragging = useRef(false)
  const onPointerDown = (e) => {
    dragging.current = true
    startX.current = (e.touches ? e.touches[0].clientX : e.clientX) || 0
  }
  const onPointerUp = (e) => {
    if (!dragging.current) return
    dragging.current = false
    const endX = (e.changedTouches ? e.changedTouches[0].clientX : e.clientX) || 0
    const dx = endX - startX.current
    const THRESH = Math.max(40, step * 0.2)
    if (dx <= -THRESH) goNext()
    else if (dx >= THRESH) goPrev()
  }

  return (
    <section className="task-list">
      <div
        className="carousel-track"
        ref={trackRef}
        style={{
          transform: `translateX(${translate}px)`,
          transition: anim ? 'transform 380ms ease-out' : 'none'
        }}
        onTransitionEnd={onTransitionEnd}
        onMouseDown={onPointerDown}
        onMouseUp={onPointerUp}
        onTouchStart={onPointerDown}
        onTouchEnd={onPointerUp}
      >
        {slots.map((t, i) => (
          <div key={`slot-${i}-${t.id}`} className="carousel-card" ref={i === 0 ? cardRef : null}>
            <TaskItem task={t} onEdit={onEdit} onDelete={onDelete} onToggle={onToggle} />
          </div>
        ))}
      </div>

      <div className="carousel-controls" style={{ display:'flex', justifyContent:'space-between', marginTop: 8 }}>
        <button type="button" onClick={goPrev} aria-label="Previous" disabled={moving}>‹ Prev</button>
        <button type="button" onClick={goNext} aria-label="Next" disabled={moving}>Next ›</button>
      </div>
    </section>
  )
}