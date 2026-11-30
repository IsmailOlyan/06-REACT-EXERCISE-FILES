import { useState } from "react";

function TodoListApp() {
  const [activeTab, setActiveTab] = useState("todo");
  const [todos, setTodos] = useState([
    { id: 1, text: "Making Exercise ", completed: false },
    { id: 2, text: "Going work today", completed: true },
  ]);
  const [inputValue, setInputValue] = useState("");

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
    <div className="min-h-screen bg-[#ece8fb] flex flex-col items-center">
      {/* Top Bar */}
      <div className="w-full bg-white py-3 px-4 flex justify-center gap-6 border-b border-purple-100">
        <button
          type="button"
          onClick={() => setActiveTab("todo")}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "todo"
              ? "bg-[#efe6ff] text-[#7c3aed]"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Todo App
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("timer")}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            activeTab === "timer"
              ? "bg-[#efe6ff] text-[#7c3aed]"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Study Timer
        </button>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-xl px-4 mt-10">
        {activeTab === "todo" ? (
          <div className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(124,58,237,0.08)] p-8">
            <h1 className="text-3xl font-bold text-center text-[#111827] mb-7">
              My Todo List
            </h1>

            <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Add a new todo..."
                className="flex-1 px-4 py-3 text-gray-700 placeholder-gray-400 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8b1cf6] focus:border-transparent"
              />
              <button
                type="submit"
                className="px-7 py-3 bg-[#8b1cf6] hover:bg-[#770ee0] text-white font-semibold rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                Add
              </button>
            </form>

            <div className="space-y-3">
              {todos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center justify-between gap-3 px-4 py-4 bg-[#f8f9fb] hover:bg-[#f2f4f8] rounded-xl transition-colors"
                >
                  <label className="flex items-center gap-3.5 flex-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="w-4 h-4 rounded border-gray-300 text-[#2563eb] focus:ring-[#2563eb] cursor-pointer"
                    />
                    <span
                      className={`text-[15px] ${
                        todo.completed
                          ? "line-through text-gray-400"
                          : "text-[#1f2937]"
                      }`}
                    >
                      {todo.text}
                    </span>
                  </label>

                  {todo.completed && (
                    <button
                      type="button"
                      onClick={() => deleteTodo(todo.id)}
                      className="text-sm font-medium text-[#dc2626] hover:text-[#b91c1c] transition-colors cursor-pointer"
                    >
                      Delete
                    </button>
                  )}
                </div>
              ))}
            </div>

            {todos.length === 0 && (
              <p className="text-center text-gray-400 text-sm mt-6">
                No todos yet. Add some tasks above!
              </p>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-[0_10px_30px_rgba(124,58,237,0.08)] p-8 text-center">
            <h2 className="text-2xl font-bold text-[#111827] mb-2">
              Study Timer
            </h2>
            <p className="text-gray-500 text-sm">
              Qaybta Study Timer halkan ayaa laga sii dhisi karaa.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoListApp;