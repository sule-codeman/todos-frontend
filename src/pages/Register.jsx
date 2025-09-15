import { useState, useContext } from "react";

import { Link, useNavigate } from "react-router-dom";

import { DataContext } from "../contexts/Context";

import logo from "../assets/logo.png";

function Register() {
  const { loadData } = useContext(DataContext);
  
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [usernamePlaceholder, setUsernamePlaceholder] = useState("Enter your Username");
  const [passwordPlaceholder, setPasswordPlaceholder] = useState("Enter your Password");

  const [error, setError] = useState("");
  const [isError, setIsError] = useState([false, false]);

  function showErrors(errors) {
    const newIsError = [false, false];

    errors.forEach((err) => {
      if (err.path == "username") {
        setUsername("");
        setUsernamePlaceholder(err.msg);

        newIsError[0] = true;
      }

      if (err.path == "password") {
        setPasswordPlaceholder(err.msg);
        newIsError[1] = true;
      }
    });

    setPassword("");
    setIsError(newIsError);
  }

  async function register(event) {
    event.preventDefault();

    const res = await fetch(`${import.meta.env.VITE_API_URL}/register`, {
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
      if (data.errors) {
        showErrors(data.errors);
      } else {
        setError(data.message);
      }
    }
  }

  return (
    <main className="min-h-screen flex">
      <div className="hidden lg:flex w-1/2 bg-blue-50 items-center justify-center p-6">
        <div className="flex flex-col items-center justify-center gap-8">
          <div className="w-44 h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 bg-white rounded-full shadow-2xl p-6 flex items-center justify-center">
            <div style={{ backgroundImage: `url(${logo})` }} className="bg-contain bg-center bg-no-repeat w-full h-full" />
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-gray-800 text-center">Welcome to Todos!</h1>
        </div>
      </div>
      <div className="w-full lg:w-1/2 bg-blue-100 flex items-center justify-center p-6">
        <div className="w-[95%] max-w-md bg-white shadow-2xl rounded-2xl py-10 px-6 sm:px-10 space-y-5">
          <h2 className="text-3xl font-light text-gray-800 text-center">Register Account</h2>
          <form method="post" autoComplete="on" onSubmit={register} className="w-full space-y-6">
            <label htmlFor="username" className="block font-semibold mb-2 ml-2 text-gray-600">Username</label>
            <input type="text" name="username" id="username" autoComplete="username" value={username} onChange={(e) => {
              setUsername(e.target.value);
              setIsError([false, isError[1]]);
            }} className={`${isError[0] ? "placeholder:text-red-400 focus:ring-red-400 border-red-500" : "focus:ring-blue-400 border-gray-300"} border focus:ring-2 outline-none px-4 py-3 rounded-lg text-gray-700 w-full`} placeholder={usernamePlaceholder} />
            <label htmlFor="password" className="block font-semibold mb-2 ml-2 text-gray-600">Password</label>
            <input type="password" name="password" id="password" autoComplete="new-password" value={password} onChange={(e) => {
              setPassword(e.target.value);
              setIsError([isError[0], false]);
            }} className={`${isError[1] ? "placeholder:text-red-400 focus:ring-red-400 border-red-500" : "focus:ring-blue-400 border-gray-300"} border focus:ring-2 outline-none px-4 py-3 rounded-lg text-gray-700 w-full`} placeholder={passwordPlaceholder} />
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
            <button type="submit" disabled={!username || !password} onClick={() => setError("")} className={`${!username || !password ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 hover:scale-101 cursor-pointer"} w-full px-8 py-3 text-white text-lg font-medium rounded-full transition-transform duration-300 shadow-md flex items-center justify-center gap-2`}>
              <span>REGISTER</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                <path fillRule="evenodd" clipRule="evenodd" d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z" />
              </svg>
            </button>
          </form>
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline font-medium">Login</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Register;
