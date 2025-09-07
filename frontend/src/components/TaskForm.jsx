import React, { useEffect, useMemo, useState } from 'react'

const PRIORITIES = ['low', 'medium', 'high']

export default function TaskForm({ initialTask, onSubmit, onCancel, busy = false }) {
  const [title, setTitle] = useState(initialTask?.title ?? '')
  const [description, setDescription] = useState(initialTask?.description ?? '')
  const [priority, setPriority] = useState(initialTask?.priority ?? 'low')
  const [error, setError] = useState('')

  useEffect(() => {
    setTitle(initialTask?.title ?? '')
    setDescription(initialTask?.description ?? '')
    setPriority(initialTask?.priority ?? 'low')
  }, [initialTask])

  const titleLeft = useMemo(() => 120 - title.trim().length, [title])

  function validate() {
    const t = title.trim()
    if (!t) {
      return "Title is required"
    }
    if (t.length > 120) {
      return "Title must be ≤ 120 chars"
    }
    if (!PRIORITIES.includes(priority)) {
      return "Priority is invalid"
    }
    if (description.length > 1000) {
      return "Description is too long"
    }
    return ''
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const msg = validate()
    if (msg) { setError(msg); return }
    setError('')

    await onSubmit({
      title: title.trim(),
      description: description,
      priority: priority
    })

    if (!initialTask) {
      setTitle(''); setDescription(''); setPriority('low')
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          maxLength={120}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
          required
          aria-invalid={!!error}
        />
        <small className="muted">{titleLeft} chars left</small>
      </div>

      <div className="form-row">
        <label htmlFor="desc">Description</label>
        <textarea
          id="desc"
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional details…"
          rows={3}
        />
      </div>

      <div className="form-row">
        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          name="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {error ? <div className="form-error" role="alert">{error}</div> : null}

      <div className="form-actions">
        {onCancel ? (
          <button type="button" onClick={onCancel} disabled={busy}>Cancel</button>
        ) : null}
        <button type="submit" disabled={busy}>
          {initialTask ? 'Save Changes' : 'Save Task'}
        </button>
      </div>
    </form>
  )
}
