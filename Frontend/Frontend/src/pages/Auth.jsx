import { useState } from "react";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate=useNavigate();

  // Input states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  // Error states
  const [errors, setErrors] = useState({});

  const buttonGradient =
    "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500";

  const validate = () => {
    const newErrors = {};
    if (!isLogin && !fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (!isLogin && password !== confirm) {
      newErrors.confirm = "Passwords do not match";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log(isLogin ? "Logging in..." : "Signing up...");
    }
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
          AI Propel
        </h1>
      </motion.div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6">
        {!isLogin && (
          <div className="relative group">
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="peer w-full px-4 pt-5 pb-2 rounded-xl border border-gray-300 dark:border-gray-700 
              bg-white/60 dark:bg-gray-800/60 
              focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500
              placeholder-transparent transition"
              placeholder="Full Name"
            />
            <label
              className="absolute left-4 top-2 text-sm text-gray-500 dark:text-gray-400 transition-all 
              peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 
              peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-500"
            >
              Full Name
            </label>
            {errors.fullName && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-xs mt-1"
              >
                {errors.fullName}
              </motion.p>
            )}
          </div>
        )}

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
          {errors.email && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-xs mt-1"
            >
              {errors.email}
            </motion.p>
          )}
        </div>

        <div className="relative group">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="peer w-full px-4 pt-5 pb-2 rounded-xl border border-gray-300 dark:border-gray-700 
            bg-white/60 dark:bg-gray-800/60 
            focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500
            placeholder-transparent transition"
            placeholder="Password"
          />
          <label
            className="absolute left-4 top-2 text-sm text-gray-500 dark:text-gray-400 transition-all 
            peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 
            peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-500"
          >
            Password
          </label>
          {errors.password && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-xs mt-1"
            >
              {errors.password}
            </motion.p>
          )}
        </div>

        {/* Forgot Password Link */}
        {isLogin && (
          <div className="flex justify-end -mt-4">
            <button
              type="button"
              className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
              onClick={() => navigate("/reset")}
            >
              Forgot Password?
            </button>
          </div>
        )}

        {!isLogin && (
          <div className="relative group">
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="peer w-full px-4 pt-5 pb-2 rounded-xl border border-gray-300 dark:border-gray-700 
              bg-white/60 dark:bg-gray-800/60 
              focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500
              placeholder-transparent transition"
              placeholder="Confirm Password"
            />
            <label
              className="absolute left-4 top-2 text-sm text-gray-500 dark:text-gray-400 transition-all 
              peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 
              peer-focus:top-2 peer-focus:text-sm peer-focus:text-purple-500"
            >
              Confirm Password
            </label>
            {errors.confirm && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-xs mt-1"
              >
                {errors.confirm}
              </motion.p>
            )}
          </div>
        )}

        <motion.button
          whileTap={{ scale: 0.95 }}
          type="submit"
          className={`${buttonGradient} w-full py-3 rounded-xl text-white font-semibold shadow-lg hover:opacity-90 transition`}
        >
          {isLogin ? "Login" : "Sign Up"}
        </motion.button>
      </form>

      {/* Footer Links */}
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
    </div>
  );
}
