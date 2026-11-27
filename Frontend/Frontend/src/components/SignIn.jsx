import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import AuthLayout from "./AuthLayout";
import Navbar from "./Navbar";
import { MdErrorOutline } from "react-icons/md";
import LoaderIcon from "./LoaderIcon";

export default function SignIn() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [serverResponseMsg, setServerResponseMsg] = useState('');
    const [isResponse, setIsResponse] = useState(true);

    const [errors, setErrors] = useState({});
    const emailRegex = /^\S+@\S+\.\S+$/;

    const validate = () => {
        const newErrors = {};
        if (!email) newErrors.email = "Email is required*";
        else if (!emailRegex.test(email)) newErrors.email = "Enter a valid email";

        if (!password) newErrors.password = "Password is required*";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            try {
                setIsResponse(false)
                const response = await fetch(`${import.meta.env.VITE_API_URL}/user-signin`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }),
                });
                setIsResponse(true)
                const result = await response.json();
                if (result.success) {
                    localStorage.setItem('token', result.token);
                    localStorage.setItem('user', JSON.stringify(result.user));
                    navigate('/')
                } else {
                    setServerResponseMsg(result.message);
                }
            } catch (error) {
                setIsResponse(true)
                setServerResponseMsg('Something went wrong. try again!')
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
                {serverResponseMsg &&
                    <div className="w-full max-w-md mx-auto flex items-center gap-2 border border-red-300 bg-red-50 text-red-700 rounded-xl px-4 py-3 shadow-sm">
                        <MdErrorOutline className="text-red-500 text-lg flex-shrink-0" />
                        <span className="text-sm font-medium">{serverResponseMsg}</span>
                    </div>
                }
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
                        className="text-sm text-indigo-600 hover:underline cursor-pointer"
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
        bg-gradient-to-r from-indigo-500 flex justify-center cursor-pointer to-purple-500 hover:from-indigo-600 hover:to-purple-600 
        shadow-md transition"
                >
                    {isResponse ? 'Sign In' : <LoaderIcon color='border-white' />}
                </motion.button>
            </AuthLayout>
        </div>
    );
}
