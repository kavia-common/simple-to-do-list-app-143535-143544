import React, { useState, useEffect } from 'react';
import Navbar from '../Navbar/Navbar';
import Sidebar from '../Sidebar/Sidebar';
import TaskStatus from '../TaskStatus/TaskStatus';
import TodoTasks from '../TodoTasks/TodoTasks';
import CompletedTasks from '../CompletedTasks/CompletedTasks';
import './Dashboard.css';

// PUBLIC_INTERFACE
const Dashboard = () => {
  const [tasks] = useState([
    {
      id: 1,
      title: "Attend Nischal's Birthday Party",
      description: "Buy gifts on the way and pick up cake from the bakery. (6 PM | Fresh Elements).....",
      status: "not_started",
      priority: "Moderate",
      createdAt: "20/06/2023",
      image: "/assets/figma_image_318_1846.png"
    },
    {
      id: 2,
      title: "Landing Page Design for TravelDays",
      description: "Get the work done by EOD and discuss with client before leaving. (4 PM | Meeting Room)",
      status: "in_progress",
      priority: "Moderate",
      createdAt: "20/06/2023"
    },
    {
      id: 3,
      title: "Presentation on Final Product",
      description: "Make sure everything is functioning and all the necessities are properly met. Prepare the team and get the documents ready for...",
      status: "in_progress",
      priority: "Moderate",
      createdAt: "19/06/2023"
    }
  ]);

  const [completedTasks] = useState([
    {
      id: 4,
      title: "Walk the dog",
      description: "Take the dog to the park and bring treats as well.",
      status: "completed",
      completedAt: "2 days ago"
    },
    {
      id: 5,
      title: "Conduct Client Meeting",
      description: "Conduct meeting and finalize the requirement specification.",
      status: "completed",
      completedAt: "2 days ago"
    }
  ]);

  const stats = {
    completed: 84,
    inProgress: 46,
    notStarted: 13
  };

  return (
    <div className="dashboard">
      <Navbar />
      <Sidebar />
      <main className="main">
        <div className="main__header">
          <h1 className="main__welcome">Welcome back, Sundar 👋</h1>
        </div>
        <div className="main__content">
          <div>
            <TaskStatus stats={stats} />
            <TodoTasks tasks={tasks} />
          </div>
          <CompletedTasks tasks={completedTasks} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
