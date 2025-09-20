// src/components/AuthLayout.jsx
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-slate-50 text-slate-900">
      {/* Logo + Title */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center mb-6"
      >
        <img src={logo} alt="Logo" className="w-14 h-14 mb-3" />
        <h1 className="text-2xl font-bold bg-clip-text text-transparent 
          bg-gradient-to-r from-indigo-500 to-purple-500">
          AI Propel
        </h1>
        <p className="text-sm text-slate-500 mt-1 text-center">{subtitle}</p>
      </motion.div>

      <form className="space-y-5 w-full max-w-md">{children}</form>

      {/* Footer */}
      <div className="mt-6 w-full max-w-md text-center text-sm text-slate-600">{footer}</div>

      <div className="mt-10 text-center text-xs text-slate-400">
        <p>&copy; {new Date().getFullYear()} AI Propel. All rights reserved.</p>
      </div>
    </div>
    
  );
}
