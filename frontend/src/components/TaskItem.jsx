import React from 'react'

const dateFmt = new Intl.DateTimeFormat(undefined, {
  year: 'numeric', month: 'short', day: '2-digit',
  hour: '2-digit', minute: '2-digit'
})

const priorityClass = (p) => {
  switch (p) {
    case 'high':   return 'badge badge-high'
    case 'medium': return 'badge badge-medium'
    default:       return 'badge badge-low'
  }
}

function TaskItem({ task, onEdit, onDelete, onToggle, busy = false }) {
  const created = new Date(task.createdAt)

  return (
    <article className={`task-item ${task.completed ? 'is-completed' : ''}`}>
      <header className="task-head">
        <span className="task-id">#{task.id}</span>
        <span className={priorityClass(task.priority)}>{task.priority}</span>
      </header>

      <h3 className="task-title">{task.title}</h3>
      {task.description ? (
        <p className="task-description">{task.description}</p>
      ) : null}

      <footer className="task-footer">
        <time className="task-created-at" dateTime={created.toISOString()}>
          {dateFmt.format(created)}
        </time>

        <div className="task-actions">
          <button type="button" onClick={() => onEdit(task.id)} disabled={busy}>
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            disabled={busy}
            aria-label={`Delete task ${task.title}`}
          >
            Delete
          </button>
          <button
            type="button"
            onClick={() => onToggle(task.id)}
            disabled={busy}
            aria-pressed={task.completed}
            className={task.completed ? 'btn-toggle is-on' : 'btn-toggle'}
          >
            {task.completed ? 'Mark Pending' : 'Mark Done'}
          </button>
        </div>
      </footer>
    </article>
  )
}

export default React.memo(TaskItem)
