import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/Todo/TodoSlice';

function AddTodo() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    dispatch(addTodo(input));
    setInput('');
  };

  return (
    <form
      onSubmit={addTodoHandler}
      className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 mb-10"
    >
      <input
        type="text"
        className="w-full sm:w-2/3 bg-gray-900 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-600 text-white py-2 px-4 text-lg transition duration-200 ease-in-out"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
      >
        ➕ Add Todo
      </button>
    </form>
  );
}

export default AddTodo;