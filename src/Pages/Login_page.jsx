import React, { useState } from "react";
import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("No user found. Please sign up first.");
      navigate("/signup");
      return;
    }

    if (user.email === form.email && user.password === form.password) {
      alert("Login successful!");
      navigate("/");
    } else {
      alert("Invalid credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-blue-100 to-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-8 rounded shadow-md w-full max-w-md border border-blue-200"
      >
        <h2 className="text-2xl font-semibold text-center text-blue-500 mb-6">
          Welcome Back 👶
        </h2>

        <form className="space-y-4" onSubmit={handleLogin}>
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
            className="w-full border rounded p-3 bg-blue-50"
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
            className="w-full border rounded p-3 bg-blue-50"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600 transition"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-sm text-center">
          Don’t have an account?{" "}
          <NavLink
            to="/signup"
            className="text-black font-medium transition duration-300 no-underline px-2 py-1 rounded hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-500 hover:text-white"
          >
            Sign Up
          </NavLink>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
