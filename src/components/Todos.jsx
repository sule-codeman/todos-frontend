import { useState, useContext } from "react";

import { createPortal } from "react-dom";

import { DataContext } from "../contexts/Context";

import { updateTodo, deleteTodo } from "../utils/utils";

function TodoModal({ todo, onClose }) {
  if (!todo) return null;

  return createPortal(
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-blue-50 bg-opacity-75">
      <div onClick={(event) => event.stopPropagation()} className="relative w-full max-w-lg p-6 bg-white rounded-lg shadow-2xl">
        <button onClick={onClose} className="absolute cursor-pointer top-2 right-2 p-2 text-gray-400 rounded-full hover:bg-gray-100">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" fill="none" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold mb-4">Task Details:</h2>
        <p className="text-gray-700 whitespace-pre-wrap break-words">{todo.task}</p>
      </div>
    </div>,
    document.body
  );
}

function Todos() {
  const { data, loadData } = useContext(DataContext);

  const [selectedTodo, setSelectedTodo] = useState(null);

  function handleOpenModal(todo) {
    setSelectedTodo(todo);
  }

  function handleCloseModal() {
    setSelectedTodo(null);
  }

  return (
    <>
      {(!data.todos || data.todos.length == 0) ? (
        <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" strokeWidth="1.5" stroke="currentColor" fill="none" className="w-24 h-24 mb-6 text-sky-300 opacity-70">
            <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" fill="#f0f9ff" />
            <path strokeLinecap="round" strokeLinejoin="round" stroke="#38bdf8" strokeWidth="2" d="M16 24h16M16 30h10" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">No tasks to display!</h2>
          <p className="text-base text-gray-500 max-w-sm mb-2">Add a new task to see there...</p>
        </div>
      ) : (
        <ul className="space-y-6">
          {(data.todos).map((todo, index) => (
            <li key={index} className="flex items-center justify-between px-6 py-2 bg-white rounded-full shadow-sm border border-gray-300">
              <div className="flex items-center gap-6 flex-grow min-w-0">
                <input type="checkbox" checked={todo.completed} onChange={() => (updateTodo(todo._id), loadData())} className="form-checkbox h-5 w-5 text-sky-600 rounded-full border-gray-300 focus:ring-sky-500 transition-colors cursor-pointer flex-shrink-0" />
                <p onClick={() => handleOpenModal(todo)} className={`${todo.completed ? "text-gray-400 line-through" : "text-gray-800"} truncate text-xl cursor-pointer`}>{todo.task}</p>
              </div>
              <button onClick={() => (deleteTodo(todo._id), loadData())} className="p-2 -mr-1 text-gray-400 cursor-pointer rounded-full hover:bg-red-50 hover:text-red-500 transition-colors duration-200 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
      <TodoModal todo={selectedTodo} onClose={handleCloseModal} />
    </>
  );
}

export default Todos;
