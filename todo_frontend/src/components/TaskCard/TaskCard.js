import React from 'react';
import './TaskCard.css';

// PUBLIC_INTERFACE
const TaskCard = ({ task, completed }) => {
  const getStatusClass = () => {
    switch (task.status) {
      case 'completed':
        return 'completed';
      case 'in_progress':
        return 'in-progress';
      default:
        return 'error';
    }
  };

  return (
    <div className={`task-card ${completed ? 'task-card--completed' : ''}`}>
      <div className="task-card__header">
        <span className={`task-card__status ${getStatusClass()}`}></span>
        <h3 className="task-card__title">{task.title}</h3>
        <button className="task-card__menu"></button>
      </div>
      <p className="task-card__description">{task.description}</p>
      <div className="task-card__footer">
        <div className="task-card__meta">
          {completed ? (
            <span className="task-card__priority">Status: Completed</span>
          ) : (
            <>
              <span className="task-card__priority">Priority: {task.priority}</span>
              <span className="task-card__progress">
                Status: {task.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </span>
            </>
          )}
        </div>
        <span className="task-card__date">
          {completed ? `Completed ${task.completedAt}` : `Created on: ${task.createdAt}`}
        </span>
      </div>
      {task.image && (
        <img src={task.image} alt="Task" className="task-card__image" />
      )}
    </div>
  );
};

export default TaskCard;
