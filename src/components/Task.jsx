import React, { useState } from "react";
import "./Task.css";

const Task = () => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTask = {
      name,
      desc,
      date,
    };

    setTasks((prevTask) => [...prevTask, newTask]);
    console.log(newTask);

    setName("");
    setDesc("");
    setDate("");
  };

  console.log(tasks);

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h1>Task manager</h1>
        {/* name */}
        <input
          type="text"
          placeholder="Enter the name of the task"
          name="name"
          required
          className="input-style"
          onChange={(e) => setName(e.target.value)}
          value={name}
        />

        {/* description */}
        <textarea
          type="text"
          placeholder="Enter the description"
          name="desc"
          rows={5}
          required
          className="input-style"
          onChange={(e) => setDesc(e.target.value)}
          value={desc}
        />

        {/* due date */}
        <input
          type="date"
          placeholder="Enter the date"
          name="date"
          required
          className="input-style"
          onChange={(e) => setDate(e.target.value)}
          value={date}
        />

        <button type="submit">Submit</button>
        <button onClick={() => setTasks([])}>Clear All Tasks</button>
      </form>

      {/* displaying the tasks */}
      <div className="task-container">
        <h1> The Result</h1>
        {tasks.map((tasks, idx) => (
          <div key={idx}>
            <h3>Current name : {tasks.name}</h3>
            <h3>Current description : {tasks.desc}</h3>
            <h3>Current date : {tasks.date}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Task;
