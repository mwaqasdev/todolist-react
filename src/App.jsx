import React, { useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (!todo.trim()) return; // prevents adding empty todos
    setTodos([...todos, { text: todo, id: Date.now(), completed: false }]);
    setTodo("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-4">Todo List React</h1>
      <div className="flex gap-2">
        <input
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          className="border p-2 rounded-md"
          placeholder="Add a todo"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-all"
        >
          Add
        </button>
      </div>

      <ul className="mt-6 space-y-2 w-full max-w-md">
        {todos.map((item) => (
          <li
            key={item.id}
            className="flex justify-between items-center bg-white p-2 rounded-md shadow"
          >
            {/* Todo Text */}
            <span
              className={item.completed ? "line-through text-gray-500" : ""}
            >
              {item.text}
            </span>

            {/* Buttons container */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleToggleComplete(item.id)}
                className="text-green-500 hover:text-green-700"
              >
                {item.completed ? "Undo" : "Complete"}
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
