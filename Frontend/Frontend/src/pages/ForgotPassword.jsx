// src/pages/ForgotPassword.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { MdCheckCircleOutline, MdErrorOutline } from "react-icons/md";
import LoaderIcon from "../components/LoaderIcon";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [responseMessage, setResponseMessage] = useState('')
  const [responseStatus, setResponseStatus] = useState(false)
  const [isResponse, setIsResponse] = useState(true)
  const navigate = useNavigate();

  const validate = () => {
    if (!email.trim()) return "Email is required*";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter a valid email address";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setMessage("");
    } else {
      setError("");
      setResponseMessage("")
      try {
        setIsResponse(false)
        const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/reset-link`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
          }
        )
        setIsResponse(true)
        const result = await response.json();
        if (result.success) {
          setResponseStatus(result.success);
          setResponseMessage(result.message);
        } else {
          setResponseStatus(result.success);
          setResponseMessage(result.message);
        }
      } catch (error) {
        setIsResponse(true)
        setResponseStatus(false);
        setResponseMessage('Something went wrong. Try again');
      }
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
      {(responseMessage && responseStatus === true) && (
        <div className="w-full max-w-md mx-auto flex items-center mb-2 gap-2 border border-green-300 bg-green-50 text-green-700 rounded-xl px-4 py-3 shadow-sm">
          <MdCheckCircleOutline className="text-green-500 text-lg flex-shrink-0" />
          <span className="text-sm font-medium">{responseMessage}</span>
        </div>
      )}
      {(responseMessage && responseStatus === false) && (
        <div className="w-full max-w-md mx-auto flex items-center mb-2 gap-2 border border-red-300 bg-red-50 text-red-700 rounded-xl px-4 py-3 shadow-sm">
          <MdErrorOutline className="text-red-500 text-lg flex-shrink-0" />
          <span className="text-sm font-medium">{responseMessage}</span> </div>
      )}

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
            {/* Tick when valid */}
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
          className="w-full py-2 rounded-lg flex justify-center text-white font-medium 
          bg-gradient-to-r from-indigo-500 to-purple-500 
          hover:from-indigo-600 hover:to-purple-600 
          shadow-md transition"
        >
          {isResponse ? 'Send Reset Link' : <LoaderIcon color='border-white' />}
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
