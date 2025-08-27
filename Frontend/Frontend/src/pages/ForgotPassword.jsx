// src/pages/ForgotPassword.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const buttonGradient =
    "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Email is required");
      setMessage("");
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Enter a valid email address");
      setMessage("");
      return;
    }
    setError("");
    setMessage("✅ If an account exists, a reset link has been sent to your email.");
    console.log("Sending reset link to:", email);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 transition-colors duration-500 
      bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 
      dark:from-gray-900 dark:via-purple-900 dark:to-black 
      text-gray-900 dark:text-gray-100"
    >
      {/* Logo + Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-8"
      >
        <img
          src={logo}
          alt="AI Propel Logo"
          className="w-16 h-16 sm:w-20 sm:h-20 object-contain mb-3"
        />
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          Trouble with logging in?
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 text-center max-w-sm">
          Enter your email address and we’ll send you a link to reset your password.
        </p>
      </motion.div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-6"
      >
        <div className="relative group">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="peer w-full px-4 pt-5 pb-2 rounded-xl border border-gray-300 dark:border-gray-700 
            bg-white/60 dark:bg-gray-800/60 
            focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500
            placeholder-transparent transition"
            placeholder="Email"
          />
          <label
            className="absolute left-4 top-2 text-sm text-gray-500 dark:text-gray-400 transition-all 
            peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 
            peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-500"
          >
            Email
          </label>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-xs mt-1"
            >
              {error}
            </motion.p>
          )}
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          type="submit"
          className={`${buttonGradient} w-full py-3 rounded-xl text-white font-semibold shadow-lg hover:opacity-90 transition`}
        >
          Send Reset Link
        </motion.button>

        {message && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-500 text-sm mt-2 text-center"
          >
            {message}
          </motion.p>
        )}
      </form>

      {/* Back to login */}
      <div className="mt-6 text-center text-sm">
        <button
          onClick={() => (window.location.href = "/auth")} // you can use react-router navigation instead
          className="text-purple-600 dark:text-purple-400 hover:underline"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}
