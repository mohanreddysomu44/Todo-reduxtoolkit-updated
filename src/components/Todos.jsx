import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo, updateTodo } from "../features/Todo/TodoSlice";

function Todos() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [editID, setEditID] = useState(null);
  const [editText, setEditText] = useState("");

  return (
    <div className="mb-16">
      <h2 className="text-2xl font-bold text-white text-center mb-6">
        📝 Your Todos
      </h2>
      {todos.length === 0 ? (
        <p className="text-center text-gray-400">
          No todos yet. Add one above!
        </p>
      ) : (
        <ul className="space-y-6">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between bg-zinc-800 px-4 py-4 rounded-xl shadow-md hover:shadow-lg transition duration-200"
            >
              {editID === todo.id ? (
                <div className="flex flex-col sm:flex-row sm:items-center w-full gap-4">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="text-black px-3 py-2 rounded-lg w-full sm:w-auto flex-grow"
                    placeholder="Edit todo..."
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        dispatch(updateTodo({ id: todo.id, text: editText }));
                        setEditID(null);
                        setEditText("");
                      }}
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition duration-200"
                    >
                      ✔️ Save
                    </button>
                    <button
                      onClick={() => {
                        setEditID(null);
                        setEditText("");
                      }}
                      className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition duration-200"
                    >
                      ❌ Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-center w-full">
                  <span className="text-white text-lg break-words">
                    {todo.text}
                  </span>
                  <div className="flex gap-2 mt-4 sm:mt-0">
                    <button
                      onClick={() => {
                        setEditID(todo.id);
                        setEditText(todo.text);
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition duration-200"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => dispatch(removeTodo(todo.id))}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition duration-200"
                      aria-label="Delete Todo"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Todos;
