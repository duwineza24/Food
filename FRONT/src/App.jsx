import React, { useState } from "react";
import Food from "./components/addFood";
import DisplayFood from "./components/displayFood";
import Register from "./components/Register";
import Login from "./components/Login";
import Comment from "./components/comment";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import { FaSun, FaMoon } from "react-icons/fa";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={`${
        dark ? "bg-black text-white" : "bg-white text-black"
      } min-h-screen transition-colors duration-300`}
    >
      <div className="flex justify-end p-4">
        <button
          onClick={() => setDark(!dark)}
          className="flex items-center space-x-2 px-4 py-2 border rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          {dark ? <FaSun /> : <FaMoon />}
          <span>{dark ? "Light" : "Dark"}</span>
        </button>
      </div>

      {/* Main Routes */}
      <Routes>
        <Route path="/" element={<Food />} />
        <Route path="/display" element={<DisplayFood />} />
        <Route path="/addFood" element={<Food />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/comment/:id" element={<Comment />} />
      </Routes>
    </div>
  );
}

export default App;
