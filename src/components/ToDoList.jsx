import { useState } from "react";
import "./ToDoList.css";

const ToDoList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Reading book", completed: false },
    { id: 2, text: "Buy groceries", completed: false },
    { id: 3, text: "Workout", completed: false },
  ]);

  const [newTask, setNewTask] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTask) {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
      setNewTask("");
    }
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleEdit = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
  };

  const handleToggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <hr />

      <form onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Add a new task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <hr />

      <ul>
        {tasks.map((task) => (
          <li
            key={task.id}
            className={task.completed ? "completed" : ""}
          >
            <span
              style={{
                textDecoration: "none",
              }}
            >
              {task.text}
            </span>
            <button className="done" onClick={() => handleToggleComplete(task.id)}>
              Done
            </button>
            <button
              className="update"
              onClick={() => {
                const newText = prompt("Edit task:", task.text);
                if (newText) handleEdit(task.id, newText);
              }}
            >
              Edit
            </button>
            <button className="delete" onClick={() => handleDelete(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <hr />
      <p>Total tasks: {tasks.length}</p>
      <p>Completed tasks: {tasks.filter((task) => task.completed).length}</p>
      <p>Incomplete tasks: {tasks.filter((task) => !task.completed).length}</p>
    </div>
  );
};

export default ToDoList;
