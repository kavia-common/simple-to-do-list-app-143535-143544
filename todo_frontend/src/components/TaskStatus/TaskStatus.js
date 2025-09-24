import React, { useEffect } from 'react';
import './TaskStatus.css';

// PUBLIC_INTERFACE
const TaskStatus = ({ stats }) => {
  useEffect(() => {
    const charts = document.querySelectorAll('.chart');
    
    charts.forEach(chart => {
      const percentage = chart.getAttribute('data-percentage');
      const chartType = chart.closest('.status-chart').querySelector('.status-chart__label').textContent.trim().toLowerCase();
      
      let chartColor;
      switch(chartType) {
        case 'completed':
          chartColor = 'var(--color-blue)';
          break;
        case 'in progress':
          chartColor = 'var(--color-in-progress)';
          break;
        case 'not started':
          chartColor = 'var(--color-not-started)';
          break;
        default:
          chartColor = 'var(--color-gray-light)';
      }
      
      chart.style.setProperty('--percentage', `${percentage}deg`);
      chart.style.setProperty('--chart-color', chartColor);
    });
  }, [stats]);

  return (
    <section className="task-status">
      <div className="task-status__header">
        <div className="task-status__title">
          <span className="task-status__icon"></span>
          Task Status
        </div>
      </div>
      <div className="task-status__charts">
        <div className="status-chart">
          <div className="chart-container">
            <div className="chart" data-percentage={stats.completed}>
              <span className="chart__percentage">{stats.completed}%</span>
            </div>
          </div>
          <div className="status-chart__label">
            <span className="status-dot completed"></span>
            Completed
          </div>
        </div>
        <div className="status-chart">
          <div className="chart-container">
            <div className="chart" data-percentage={stats.inProgress}>
              <span className="chart__percentage">{stats.inProgress}%</span>
            </div>
          </div>
          <div className="status-chart__label">
            <span className="status-dot in-progress"></span>
            In Progress
          </div>
        </div>
        <div className="status-chart">
          <div className="chart-container">
            <div className="chart" data-percentage={stats.notStarted}>
              <span className="chart__percentage">{stats.notStarted}%</span>
            </div>
          </div>
          <div className="status-chart__label">
            <span className="status-dot not-started"></span>
            Not Started
          </div>
        </div>
      </div>
    </section>
  );
};

export default TaskStatus;
