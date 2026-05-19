import React, { useState } from "react";

const TodoList = () => {
  const [tasks, setTasks] = useState(["task1", "task2"]);
  const [newTask, setNewTask] = useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function addTask() {
    if (newTask.trim() !== "") {
      setTasks((t) => [...t, newTask]);
      setNewTask("");
    }
  }

  function deleteTask(id) {
    const updatedTasks = tasks.filter((_, i) => i !== id);
    setTasks(updatedTasks);
  }

  function moveTaskUp(id) {
    if (id > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[id], updatedTasks[id - 1]] = [
        updatedTasks[id - 1],
        updatedTasks[id],
      ];
      setTasks(updatedTasks);
    }
  }

  function moveTaskDown(id) {
    if (id < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[id], updatedTasks[id + 1]] = [
        updatedTasks[id + 1],
        updatedTasks[id],
      ];
      setTasks(updatedTasks);
    }
  }

  return (
    <div className="to-do-list">
      <h1>To-Do List</h1>

      <div>
        <input
          type="text"
          placeholder="Enter a task..."
          value={newTask}
          onChange={handleInputChange}
        />
        <button className="add-btn" onClick={addTask}>
          Add
        </button>
      </div>

      <ol>
        {tasks.map((task, id) => (
          <li key={id}>
            <span className="text">{task}</span>
            <button className="delete-btn" onClick={() => deleteTask(id)}>
              Delete
            </button>
            <button className="move-btn" onClick={() => moveTaskUp(id)}>
              ☝️
            </button>
            <button className="move-btn" onClick={() => moveTaskDown(id)}>
              👇
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default TodoList;
