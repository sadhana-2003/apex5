import React from 'react';
import TaskList from './TaskList';
import TaskForm from './TaskForm';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>My Task Manager</h2>
      <TaskForm />
      <TaskList />
    </div>
  );
}

export default App;