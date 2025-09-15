import { useState, useContext } from "react";

import { DataContext } from "../contexts/Context";

import Navbar from "../components/Navbar";
import Todos from "../components/Todos";

import { createTodo } from "../utils/utils";

function Home() {
  const { loadData } = useContext(DataContext);

  const [task, setTask] = useState("");

  function handleCreatingTodo() {
    setTask("");
    createTodo(task);
    loadData();
  }

  return (
    <>
      <header className="flex flex-col mb-8">
        <Navbar />
      </header>
      <main>
        <section className="px-5">
          <div className="flex gap-3.5">
            <input type="text" value={task} onChange={(event) => setTask(event.target.value)} placeholder="Enter Your Task" className="w-full px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm text-lg" />
            <button disabled={!task} onClick={handleCreatingTodo} className={`${task.trim() ? "cursor-pointer bg-sky-500 hover:bg-sky-600" : "cursor-not-allowed bg-gray-400"} px-3 rounded-full text-white`}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </section>
        <hr className="mt-8 border-gray-300" />
        <section className="py-4 px-4 sm:py-6 sm:px-6 lg:py-8 lg:px-8">
          <h2 className="text-2xl font-bold mb-4">Your Tasks:</h2>
          <Todos />
        </section>
      </main>
    </>
  );
}

export default Home;
