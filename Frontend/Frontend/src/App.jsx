// src/pages/Auth.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import logo from "./assets/logo.png";

export default function Signup() {
  const [isLogin, setIsLogin] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // THEME CONFIG (same as App.jsx)
  const baseTheme = darkMode
    ? "dark bg-gradient-to-br from-gray-950 via-purple-900 to-black text-gray-100"
    : "bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-gray-900";

  const cardTheme =
    "w-full max-w-md p-8 rounded-2xl shadow-2xl border backdrop-blur-xl transition " +
    (darkMode
      ? "bg-gray-900/70 border-gray-800"
      : "bg-white/70 border-gray-200");

  const buttonGradient = darkMode
    ? "bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600"
    : "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500";

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-500 ${baseTheme}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={cardTheme}
      >
        {/* Header (Logo + Theme Toggle) */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="AI Propel Logo"
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
            />
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
              AI Propel
            </h1>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`${buttonGradient} px-3 py-2 rounded-xl text-white shadow-md hover:opacity-90 transition`}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Form */}
        <form className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full p-3 rounded-xl border bg-white/70 dark:bg-gray-800/70 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-xl border bg-white/70 dark:bg-gray-800/70 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full p-3 rounded-xl border bg-white/70 dark:bg-gray-800/70 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm your password"
                className="w-full p-3 rounded-xl border bg-white/70 dark:bg-gray-800/70 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          )}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className={`${buttonGradient} w-full py-3 rounded-xl text-white font-semibold shadow-lg hover:opacity-90 transition`}
          >
            {isLogin ? "Login" : "Sign Up"}
          </motion.button>
        </form>

        {/* Switch Mode */}
        <div className="mt-6 text-center text-sm">
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="text-purple-600 dark:text-purple-400 hover:underline"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setIsLogin(true)}
                className="text-purple-600 dark:text-purple-400 hover:underline"
              >
                Login
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
