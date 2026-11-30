import { useState } from "react";
import "./TodoApp.css";

function TodoListApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: "hey whtsapp", completed: false },
    { id: 2, text: "how are yu doing", completed: true },
    { id: 3, text: "This is cool right ?", completed: false },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isInputActive, setIsInputActive] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: inputValue.trim(), completed: false },
    ]);
    setInputValue("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todo-page">
      <div className="todo-card">
        <h1 className="todo-title">My Todo List</h1>

        <form onSubmit={handleSubmit} className="todo-form">
          <input
            type="text"
            value={inputValue}
            onClick={() => setIsInputActive(true)}
            onFocus={() => setIsInputActive(true)}
            onBlur={() => setIsInputActive(false)}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new todo..."
            className={`todo-input ${isInputActive ? "active" : ""}`}
          />
          <button type="submit" className="todo-add-btn">
            <span className="todo-add-circle" />
            <span>Add</span>
          </button>
        </form>

        <div className="todo-list">
          {todos.map((todo) => (
            <div key={todo.id} className="todo-item">
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="todo-checkbox"
                />
                <span
                  className={`todo-text ${todo.completed ? "completed" : ""}`}
                >
                  {todo.text}
                </span>
              </label>

              <button
                type="button"
                onClick={() => deleteTodo(todo.id)}
                className="todo-delete-btn"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        {todos.length === 0 && (
          <p className="todo-empty">No todos yet. Add some tasks above!</p>
        )}
      </div>
    </div>
  );
}

export default TodoListApp;