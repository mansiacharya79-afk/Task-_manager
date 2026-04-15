"use client";
import { useEffect, useState } from "react";


export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

useEffect(() => {
  fetch("/api/tasks")
    .then((res) => res.json())
    .then((data) => setTasks(data));
}, []);

  const addTask = async () => {
  await fetch("/api/tasks", {
    method: "POST",
    body: JSON.stringify({ task: input }),
  });

  setTasks([...tasks, input]);
  setInput("");
};
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask}>Add</button>

      {tasks.map((task, i) => (
        <div key={i}>
          <p>{task}</p>
          <button onClick={() => deleteTask(i)}>Delete</button>
        </div>
      ))}
    </div>
  );
}