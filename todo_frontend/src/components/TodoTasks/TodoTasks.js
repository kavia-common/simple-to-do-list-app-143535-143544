import React from 'react';
import TaskCard from '../TaskCard/TaskCard';
import './TodoTasks.css';

// PUBLIC_INTERFACE
const TodoTasks = ({ tasks }) => {
  return (
    <section className="todo-tasks">
      <div className="todo-tasks__header">
        <div className="todo-tasks__title">
          <span className="todo-tasks__icon"></span>
          To-Do
          <span className="todo-tasks__today">Today</span>
        </div>
        <button className="todo-tasks__add">
          <span className="add-icon"></span>
          Add task
        </button>
      </div>
      <div className="todo-tasks__list">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </section>
  );
};

export default TodoTasks;
