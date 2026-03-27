import React from 'react';

export default function TodoCard({ todo, onToggleComplete, onDelete, isManager }) {
  return (
    <div className="card mb-2">
      <div className="card-body d-flex justify-content-between align-items-start">
        <div>
          <h5 className="card-title">{todo.title}</h5>
          <p className="card-text">{todo.description}</p>
          <small className="text-muted">
  Due: {todo.dueDate ? new Date(todo.dueDate).toLocaleString() : '—'} |
  AssignedTo: {todo.assignedToUsername ?? (todo.assignedToUserId ?? '—')} |
  CreatedBy: {todo.createdByUsername ?? todo.createdByUserId}
</small>
        </div>
        <div className="d-flex flex-column align-items-end gap-2">
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              checked={!!todo.isCompleted}
              onChange={() => onToggleComplete && onToggleComplete(todo)}
              id={`chk-${todo.id}`}
            />
            <label className="form-check-label" htmlFor={`chk-${todo.id}`}>Done</label>
          </div>
          {isManager && (
            <button className="btn btn-danger btn-sm" onClick={() => onDelete && onDelete(todo.id)}>Delete</button>
          )}
        </div>
      </div>
    </div>
  );
}