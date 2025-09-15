import { Link } from "react-router-dom";

import logo from "../assets/logo.png";

function Start() {
  return (
    <main className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <div className="flex flex-col items-center justify-center gap-10 md:flex-row md:gap-20 lg:gap-28">
        <div className="w-44 h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 bg-white rounded-full shadow-2xl p-6 flex items-center justify-center">
          <div style={{ backgroundImage: `url(${logo})` }} className="bg-contain bg-center bg-no-repeat w-full h-full" />
        </div>
        <div className="flex flex-col items-center md:items-start gap-8">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-800 mb-3">Todos</h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 font-light">Organize Your Daily Life Tasks</p>
          </div> 
          <Link to="/login" className="px-8 md:px-10 py-3 md:py-4 bg-blue-600 text-white text-lg md:text-xl font-medium rounded-full hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 flex items-center gap-2">
            <span>GET STARTED</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
              <path fillRule="evenodd" clipRule="evenodd" d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z" />
            </svg>
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Start;
