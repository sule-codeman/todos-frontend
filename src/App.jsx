import { Route, Routes } from "react-router-dom";

import "./App.css";
import { Start, Login, Register, Home, Logout } from "./pages";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Start />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/logout" element={<Logout />} />
    </Routes>
  );
}

export default App;
