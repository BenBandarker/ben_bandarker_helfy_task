import React, { useEffect, useMemo, useState, useCallback } from 'react'
import TaskList from './components/TaskList.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskFilter from './components/TaskFilter.jsx'
import { Api } from './services/api.js'
import './styles/app.css'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [editingTask, setEditingTask] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    Api.getAll()
      .then(list => !cancelled && setTasks(Array.isArray(list) ? list : []))
      .catch(err => !cancelled && setError(err?.message || 'Failed to load tasks'))
      .finally(() => !cancelled && setLoading(false))
    return () => { cancelled = true }
  }, [])

  const counts = useMemo(() => ({
    all: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  }), [tasks])

  const filtered = useMemo(() => {
    switch (filter) {
      case 'completed': return tasks.filter(t => t.completed)
      case 'pending':   return tasks.filter(t => !t.completed)
      default:          return tasks
    }
  }, [tasks, filter])

  const handleCreate = useCallback(async (form) => {
    try {
      setLoading(true)
      const created = await Api.create(form)
      setTasks(prev => [...prev, created])
      setFilter('all')
    } catch (e) {
      setError(e?.message || 'Failed to create task')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleUpdate = useCallback(async (id, form) => {
    try {
      setLoading(true)
      const updated = await Api.update(id, form)
      setTasks(prev => prev.map(t => t.id === id ? updated : t))
      setEditingTask(null)
    } catch (e) {
      setError(e?.message || 'Failed to update task')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleDelete = useCallback(async (id) => {
    try {
      await Api.remove(id)
      setTasks(prev => prev.filter(t => t.id !== id))
    } catch (e) {
      setError(e?.message || 'Failed to delete task')
    }
  }, [])

  const handleToggle = useCallback(async (id) => {
    try {
      const updated = await Api.toggle(id)
      setTasks(prev => prev.map(t => t.id === id ? updated : t))
    } catch (e) {
      setError(e?.message || 'Failed to toggle task')
    }
  }, [])

  const startEdit = useCallback((id) => {
    const t = tasks.find(x => x.id === id)
    if (t) setEditingTask(t)
  }, [tasks])

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="subtitle">React + Express (In-Memory)</p>
      </header>

      {error && (
        <div className="form-error" role="alert" style={{ marginBottom: 12 }}>
          {error} <button type="button" onClick={() => setError('')}>×</button>
        </div>
      )}

      <main className="app-content">
        <TaskForm
          initialTask={editingTask || undefined}
          onSubmit={editingTask
            ? (form) => handleUpdate(editingTask.id, form)
            : handleCreate
          }
          onCancel={editingTask ? () => setEditingTask(null) : undefined}
          busy={loading}
        />

        <TaskFilter
          value={filter}
          onChange={setFilter}
          counts={counts}
          disabled={loading}
        />

        <TaskList
          tasks={filtered}
          loading={loading}
          onEdit={startEdit}
          onDelete={handleDelete}
          onToggle={handleToggle}
        />
      </main>
    </div>
  )
}
