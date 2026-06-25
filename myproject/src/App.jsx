import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: task,
      status: "To Do",
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const updateStatus = (id, status) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, status } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="container">
      <h1>TaskFlow Project Board</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>
      </div>

      <div className="board">
        {["To Do", "In Progress", "Done"].map(
          (column) => (
            <div className="column" key={column}>
              <h2>{column}</h2>

              {tasks
                .filter(
                  (task) =>
                    task.status === column
                )
                .map((task) => (
                  <div
                    className="card"
                    key={task.id}
                  >
                    <p>{task.title}</p>

                    <select
                      value={task.status}
                      onChange={(e) =>
                        updateStatus(
                          task.id,
                          e.target.value
                        )
                      }
                    >
                      <option>
                        To Do
                      </option>
                      <option>
                        In Progress
                      </option>
                      <option>
                        Done
                      </option>
                    </select>

                    <button
                      onClick={() =>
                        deleteTask(task.id)
                      }
                    >
                      Delete
                    </button>
                  </div>
                ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default App;