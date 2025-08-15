import { useState } from "react";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white font-sans">
      <header className="py-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">🚀 Todo Manager</h1>
        <p className="mt-2 text-gray-300 text-lg">Stay organized. Stay productive.</p>
      </header>
      <main className="max-w-3xl mx-auto px-4">
        <AddTodo />
        <Todos />
      </main>
    </div>
  );
}

export default App;