// src/pages/ForgotPassword.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    if (!email.trim()) return "Email is required";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter a valid email address";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setMessage("");
    } else {
      setError("");
      setMessage("✅ If an account exists, a reset link has been sent to your email.");
      console.log("Sending reset link to:", email);
    }
  };

  const emailValid = /\S+@\S+\.\S+/.test(email);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-gray-100 text-gray-900">
      
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center mb-6"
      >
        <img src={logo} alt="Logo" className="w-14 h-14 mb-3" />
        <h1 className="text-2xl font-bold bg-clip-text text-transparent 
         bg-gradient-to-r from-indigo-500 to-purple-500">
          Trouble with signing in?
        </h1>
        <p className="text-sm text-gray-500 mt-1 text-center max-w-sm">
          Enter your email address and we’ll send you a link to reset your password.
        </p>
      </motion.div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5 w-full max-w-md">
        <div>
          <label className="block text-sm font-medium mb-1">Email*</label>
          <div className="relative">
            <input
              type="email"
              value={email}
              placeholder="your@example.com"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg bg-white
              focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none pr-10"
            />
            {/* ✅ Tick when valid */}
            {emailValid && (
              <AiOutlineCheckCircle
                size={20}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
              />
            )}
          </div>
          {error && (
            <p className="text-red-500 text-xs mt-1">{error}</p>
          )}
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="w-full py-2 rounded-lg text-white font-medium 
          bg-gradient-to-r from-indigo-500 to-purple-500 
          hover:from-indigo-600 hover:to-purple-600 
          shadow-md transition"
        >
          Send Reset Link
        </motion.button>

        {message && (
          <p className="text-green-500 text-sm mt-2 text-center">{message}</p>
        )}
      </form>

      {/* Back to login */}
      <div className="mt-6 text-center text-sm">
        <button
          onClick={() => (navigate("/auth/signin"))}
          className="text-indigo-600 hover:underline"
        >
          Back to Sign In
        </button>
      </div>
      <div className="mt-10 text-center text-xs text-slate-400">
        <p className="mt-1">&copy; {new Date().getFullYear()} AI Propel. All rights reserved.</p>
      </div>
    </div>
  );
}
