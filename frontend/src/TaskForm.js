import React, { useState } from 'react';
import axios from 'axios';

function TaskForm() {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post('http://localhost:5000/api/tasks', { title })
      .then(() => {
        alert('Task added!');
        setTitle('');
      })
      .catch((err) => {
        console.error('Error adding task:', err);
        alert('Failed to add task. Please check backend.');
      });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task"
        required
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TaskForm;