import { useState } from "react";

const TodoList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "task1", completed: false },
    { id: 2, text: "task2", completed: true },
  ]);
  const [input, setInput] = useState("");

  function addTask() {
    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setInput("");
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

  function makeTaskDone(id) {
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

  return (
    <div className="to-do-list">
      <h1>To-Do List</h1>

      <div>
        <input
          type="text"
          placeholder="Enter a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="add-btn" onClick={addTask}>
          Add
        </button>
      </div>

      <ol>
        {tasks.map((task) => {
          if (!task.completed) {
            return (
              <li key={task.id}>
                <span className="text">{task.text}</span>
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
                <button
                  className="done-btn"
                  onClick={() => makeTaskDone(task.id)}
                >
                  Done
                </button>
              </li>
            );
          }
        })}
      </ol>
      <h2>Completed Tasks</h2>
      {tasks.map((task) => {
        if (task.completed) {
          return (
            <li key={task.id}>
              <span className="text">{task.text}</span>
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
              <button
                className="done-btn"
                onClick={() => makeTaskDone(task.id)}
              >
                Done
              </button>
            </li>
          );
        }
      })}
    </div>
  );
};

export default TodoList;
