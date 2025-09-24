import React from 'react';
import TaskCard from '../TaskCard/TaskCard';
import './CompletedTasks.css';

// PUBLIC_INTERFACE
const CompletedTasks = ({ tasks }) => {
  return (
    <section className="completed-tasks">
      <div className="completed-tasks__header">
        <div className="completed-tasks__title">
          <span className="completed-tasks__icon"></span>
          Completed Task
        </div>
      </div>
      <div className="completed-tasks__list">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} completed />
        ))}
      </div>
    </section>
  );
};

export default CompletedTasks;
