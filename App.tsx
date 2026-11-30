
import { useState } from "react";
import "./App.css";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState("");

  // Add task
  const addTodo = () => {
    if (!task.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      title: task.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTask("");
  };

  // Complete or undo task
  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Delete task
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Search automatically using the same input
  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().startsWith(task.trim().toLowerCase())
  );

  // Check whether input matches an existing task
  const isExistingTask = todos.some(
    (todo) => todo.title.toLowerCase() === task.trim().toLowerCase()
  );

  return (
    <div className="app">
      <h1>My Todo App</h1>

      {/* Single input for Add and Search */}
      <div className="input-container">
        <input
          type="text"
          placeholder="Enter task or search..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTodo();
          }}
        />

        <button
          className="add-btn"
          onClick={addTodo}
          disabled={!task.trim() || isExistingTask}
        >
          Add Task
        </button>
      </div>

      {/* Task List */}
      <ul>
        {filteredTodos.map((todo) => (
          <li key={todo.id}>
            <span className={todo.completed ? "completed" : ""}>
              {todo.title}
            </span>

            <div className="button-group">
              <button
                className="complete-btn"
                onClick={() => toggleTodo(todo.id)}
              >
                {todo.completed ? "Undo" : "Complete"}
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {filteredTodos.length === 0 && (
        <p className="empty-message">
          {task.trim()
            ? "No matching tasks found!"
            : "No tasks yet. Add your first task!"}
        </p>
      )}

      <p className="task-count">
        Total Tasks: {todos.length} | Completed:{" "}
        {todos.filter((todo) => todo.completed).length}
      </p>
    </div>
  );
}

export default App;
