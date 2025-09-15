import { useState, useEffect, useContext } from "react";

import { Link } from "react-router-dom";

import { DataContext } from "../contexts/Context";

import logo from "../assets/logo.png";

function Navbar() {
  const { data } = useContext(DataContext);

  const username = data.username || "Guest";

  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const handler = (event) => {
      if (!event.target.closest("#menu-btn") && !event.target.closest("#menu-panel")) {
        setShowMenu(false);
      }
    };

    document.addEventListener("click", handler);

    return () => document.removeEventListener("click", handler);
  }, []);

  return (
    <nav className="flex items-center px-4 md:px-8 h-20 justify-between bg-white shadow-xl">
      <div style={{ backgroundImage: `url(${logo})` }} className="bg-contain bg-center bg-no-repeat w-15 h-15" />
      <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Todos</h1>
      <div className="relative">
        <button id="menu-btn" onClick={() => setShowMenu(!showMenu)} className="flex items-center justify-center text-xl w-12 h-12 transition-colors duration-200 bg-blue-50 rounded-full cursor-pointer hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sky-600">{username[0].toUpperCase()}</button>
        <div id="menu-panel" className={`${showMenu ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"} absolute right-0 mt-10 w-60 flex flex-col rounded-2xl bg-white shadow-2xl border border-gray-100 p-3 z-50 transition-all duration-300 transform`}>
          <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true" className="w-10 h-10 text-gray-400">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <div className="flex flex-col">
              <p className="text-sm text-gray-500">Logged in as</p>
              <p className="text-base font-semibold text-gray-800 truncate">{username}</p>
            </div>
          </div>
          <Link to="/logout" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg text-red-600 transition-colors hover:bg-red-100 hover:text-red-700" onClick={() => setShowMenu(false)}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" className="w-5 h-5">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            <span>Logout</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
