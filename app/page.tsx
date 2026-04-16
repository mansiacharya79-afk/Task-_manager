"use client";
import { useEffect, useState } from "react";

type Task = {
  text: string;
  completed: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const normalized = Array.isArray(data)
          ? data
              .map((item) => {
                if (typeof item === "string") return { text: item, completed: false };
                if (item && typeof item.text === "string") {
                  return { text: item.text, completed: Boolean(item.completed) };
                }
                return null;
              })
              .filter((item): item is Task => item !== null)
          : [];
        setTasks(normalized);
      })
      .catch(() => setTasks([]));
  }, []);

  const addTask = async () => {
    const nextTask = input.trim();
    if (!nextTask) return;

    await fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ task: nextTask }),
    }).catch(() => null);

    setTasks([...tasks, { text: nextTask, completed: false }]);
    setInput("");
  };

  const deleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleTask = (index: number) => {
    setTasks(
      tasks.map((task, i) =>
        i === index ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <main className="page-shell">
      <section className="task-card">
        <h1>Task Manager</h1>

        <div className="task-input-row">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter task"
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <div className="task-list">
          {tasks.map((task, i) => (
            <div className="task-item" key={`${task.text}-${i}`}>
              <label className="task-item-main">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(i)}
                />
                <p className={task.completed ? "task-text completed" : "task-text"}>
                  {task.text}
                </p>
              </label>
              <button onClick={() => deleteTask(i)}>Delete</button>
            </div>
          ))}
        </div>

        {tasks.length === 0 && <p className="empty-state">No tasks yet.</p>}
      </section>
    </main>
  );
}