import React, { useEffect, useState } from 'react';
import axios from 'axios';

function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/tasks')
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h3>Tasks</h3>
      {tasks.map(task => (
        <div key={task._id}>
          <p>{task.title}</p>
        </div>
      ))}
    </div>
  );
}

export default TaskList;