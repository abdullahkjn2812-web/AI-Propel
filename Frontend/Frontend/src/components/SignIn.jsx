import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import AuthLayout from "./AuthLayout";
import Navbar from "./Navbar";

export default function SignIn() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [errors, setErrors] = useState({});
    const emailRegex = /^\S+@\S+\.\S+$/;

    const validate = () => {
        const newErrors = {};
        if (!email) newErrors.email = "Email is required";
        else if (!emailRegex.test(email)) newErrors.email = "Enter a valid email";

        if (!password) newErrors.password = "Password is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()){
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/user-signin`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }),
                });

                const result = await response.json();
                if (result.success) { 
                    localStorage.setItem('token',result.token);
                    localStorage.setItem('user',result.user);
                    navigate('/')
                } else {
                    alert(result.message);
                }
            } catch (error) {
                alert("An error occurred. Please try again.");
            }
        }
    };

    return (
        <div className="w-full h-full">
            <Navbar />
            <AuthLayout
                subtitle="Welcome back! Please sign in"
                footer={
                    <>
                        Don’t have an account?{" "}
                        <NavLink to={`/auth/signup`} className="text-indigo-600 hover:underline">
                            Sign Up
                        </NavLink>
                    </>
                }
            >
                <div className="w-full">
                    <label className="block text-sm font-medium mb-1">Email*</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg bg-slate-50 focus:ring-2 
          focus:ring-indigo-400 focus:border-indigo-400 outline-none"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Password*</label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg bg-slate-50 pr-10 
            focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
                        />
                        <span
                            className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-500"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                        </span>
                    </div>
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                </div>

                <div className="flex justify-end">
                    <button
                        type="button"
                        className="text-sm text-indigo-600 hover:underline"
                        onClick={() => navigate("/auth/reset")}
                    >
                        Forgot Password?
                    </button>
                </div>

                <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    onClick={handleSubmit}
                    className="w-full py-2 rounded-lg text-white font-medium 
        bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 
        shadow-md transition"
                >
                    Sign In
                </motion.button>
            </AuthLayout>
        </div>
    );
}
