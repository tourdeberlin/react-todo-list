import { useState } from "react";

const TodoList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "task1", completed: false },
    { id: 2, text: "task2", completed: true },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState("");

  function addTask() {
    if (!inputValue.trim()) return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTasks((t) => [...t, newTask]);
    setInputValue("");
  }

  function deleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  function moveTaskUp(task) {
    const taskIndex = tasks.indexOf(task);
    if (taskIndex > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[taskIndex], updatedTasks[taskIndex - 1]] = [
        updatedTasks[taskIndex - 1],
        updatedTasks[taskIndex],
      ];
      setTasks(updatedTasks);
    }
  }

  function moveTaskDown(task) {
    const taskIndex = tasks.indexOf(task);
    if (taskIndex < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[taskIndex], updatedTasks[taskIndex + 1]] = [
        updatedTasks[taskIndex + 1],
        updatedTasks[taskIndex],
      ];
      setTasks(updatedTasks);
    }
  }

  function toggleTask(id) {
    const newTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed,
        };
      } else {
        return task;
      }
    });
    setTasks(newTasks);
  }

  function startEditing(task) {
    setEditingId(task.id);
    setEditingValue(task.text);
  }

  function saveTask(id) {
    if (!editingValue.trim()) return;

    const newTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          text: editingValue,
        };
      } else {
        return task;
      }
    });
    setTasks(newTasks);
    setEditingId(null);
  }

  function cancelEditing() {
    setEditingId(null);
    setEditingValue("");
  }

  function renderTasks(completed) {
    return tasks
      .filter((task) => task.completed === completed)
      .map((task) => (
        <li key={task.id}>
          {task.id !== editingId ? (
            <>
              <span className="text" onClick={() => startEditing(task)}>
                {task.text}
              </span>
              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
              <button className="move-btn" onClick={() => moveTaskUp(task)}>
                ☝️
              </button>
              <button className="move-btn" onClick={() => moveTaskDown(task)}>
                👇
              </button>
              <button className="done-btn" onClick={() => toggleTask(task.id)}>
                Done
              </button>
            </>
          ) : (
            <>
              <input
                value={editingValue}
                onChange={(e) => setEditingValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    saveTask(task.id);
                  }

                  if (e.key === "Escape") {
                    cancelEditing();
                  }
                }}
              />
              <button onClick={() => saveTask(task.id)} className="save-btn">
                Save
              </button>
            </>
          )}
        </li>
      ));
  }

  return (
    <div className="to-do-list">
      <h1>To-Do List</h1>

      <div>
        <input
          type="text"
          placeholder="Enter a task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button className="add-btn" onClick={addTask}>
          Add
        </button>
      </div>

      <ol>{renderTasks(false)}</ol>

      <h2>Completed Tasks</h2>
      <ol>{renderTasks(true)}</ol>
    </div>
  );
};

export default TodoList;
