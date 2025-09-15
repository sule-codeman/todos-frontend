import { useState, useContext } from "react";

import { Link, useNavigate } from "react-router-dom";

import { DataContext } from "../contexts/Context";

import logo from "../assets/logo.png";

function Login() {
  const { loadData } = useContext(DataContext);

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  async function login(event) {
    event.preventDefault();

    const res = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
      credentials: "include",
    });

    const data = await res.json();

    if (res.ok) {
      loadData();
      navigate("/home");
    } else {
      setError(data.message);
    }
  }

  return (
    <main className="min-h-screen flex">
      <div className="w-full lg:w-1/2 bg-blue-100 flex items-center justify-center p-6">
        <div className="w-[95%] max-w-md bg-white shadow-2xl rounded-2xl py-10 px-6 sm:px-10 space-y-5">
          <h2 className="text-3xl font-light text-gray-800 text-center">Login Account</h2>
          <form method="post" autoComplete="on" onSubmit={login} className="w-full space-y-6">
            <label htmlFor="username" className="block font-semibold mb-2 ml-2 text-gray-600">Username</label>
            <input type="text" name="username" id="username" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} className="border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none px-4 py-3 rounded-lg text-gray-700 w-full" placeholder="Enter your Username" />
            <label htmlFor="password" className="block font-semibold mb-2 ml-2 text-gray-600">Password</label>
            <input type="password" name="password" id="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} className="border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none px-4 py-3 rounded-lg text-gray-700 w-full" placeholder="Enter your Password" />
            {error && (
              <div className="flex items-center justify-center gap-2 text-red-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12" y2="16" />
                </svg>
                <p className="text-sm">{error}</p>
              </div>
            )}
            <button type="submit" disabled={!username || !password} className={`${!username || !password ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 hover:scale-101 cursor-pointer"} w-full px-8 py-3 text-white text-lg font-medium rounded-full transition-transform duration-300 shadow-md flex items-center justify-center gap-2`}>
              <span>LOGIN</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                <path fillRule="evenodd" clipRule="evenodd" d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z" />
              </svg>
            </button>
          </form>
          <p className="text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600 hover:underline font-medium">Register</Link>
          </p>
        </div>
      </div>
      <div className="hidden lg:flex w-1/2 bg-blue-50 items-center justify-center p-6">
        <div className="flex flex-col items-center justify-center gap-8">
          <div className="w-44 h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 bg-white rounded-full shadow-2xl p-6 flex items-center justify-center">
            <div style={{ backgroundImage: `url(${logo})` }} className="bg-contain bg-center bg-no-repeat w-full h-full" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-800 text-center">Welcome Back!</h1>
        </div>
      </div>
    </main>
  );
}

export default Login;
