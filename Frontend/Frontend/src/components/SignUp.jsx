// src/pages/Auth/SignUp.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { AiOutlineEye, AiOutlineEyeInvisible, AiOutlineCheckCircle } from "react-icons/ai";
import AuthLayout from "./AuthLayout";
import Navbar from "./Navbar";
import { NavLink } from "react-router-dom";

export default function SignUp() {
    const [step, setStep] = useState(1);

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [errors, setErrors] = useState({});

    const emailRegex = /^\S+@\S+\.\S+$/;
    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    const validateStep = () => {
        const newErrors = {};
        if (step === 1) {
            if (!email.trim()) newErrors.email = "Email is required*";
            else if (!emailRegex.test(email)) newErrors.email = "Enter a valid email";
        }
        if (step === 2) {
            if (!password) newErrors.password = "Password is required*";
            else if (!passwordRegex.test(password))
                newErrors.password =
                    "Password must be 8+ chars, with uppercase, lowercase, number, special char.";
            if (password !== confirm) newErrors.confirm = "Passwords do not match";
        }
        if (step === 3) {
            if (!fullName.trim()) newErrors.fullName = "Username is required*";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = (e) => {
        e.preventDefault();
        if (validateStep()) {
            if (step < 3) setStep(step + 1);
            else console.log("Signing up...", { email, password, fullName });
        }
    };

    return (
        <div className="w-full h-full">
            <Navbar />
            <AuthLayout
                subtitle="Create your new account"
                footer={
                    <>
                        Already have an account?{" "}
                        <NavLink to={`/auth/signin`} className="text-indigo-600 hover:underline">
                            Sign In
                        </NavLink>

                    </>
                }
            >
                {/* Step 1 - Email */}
                {step === 1 && (
                    <div>
                        <label className="block text-sm font-medium mb-1">Email*</label>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="your@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg bg-slate-50 pr-10
                  focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
                            />
                            {emailRegex.test(email) && (
                                <AiOutlineCheckCircle
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
                                    size={20}
                                />
                            )}
                        </div>
                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                        )}
                    </div>
                )}

                {/* Step 2 - Password + Confirm */}
                {step === 2 && (
                    <>
                        <div>
                            <label className="block text-sm font-medium mb-1">Password*</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 pr-20
                    focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
                                />
                                {passwordRegex.test(password) && (
                                    <AiOutlineCheckCircle
                                        className="absolute right-8 top-1/2 -translate-y-1/2 text-green-500"
                                        size={20}
                                    />
                                )}
                                <span
                                    className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-500"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <AiOutlineEyeInvisible size={20} />
                                    ) : (
                                        <AiOutlineEye size={20} />
                                    )}
                                </span>
                            </div>
                            {errors.password && (
                                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Confirm Password*</label>
                            <div className="relative">
                                <input
                                    type={showConfirm ? "text" : "password"}
                                    value={confirm}
                                    onChange={(e) => setConfirm(e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg bg-slate-50 pr-20
                    focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
                                />
                                {confirm && confirm === password && (
                                    <AiOutlineCheckCircle
                                        className="absolute right-8 top-1/2 -translate-y-1/2 text-green-500"
                                        size={20}
                                    />
                                )}
                                <span
                                    className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-500"
                                    onClick={() => setShowConfirm(!showConfirm)}
                                >
                                    {showConfirm ? (
                                        <AiOutlineEyeInvisible size={20} />
                                    ) : (
                                        <AiOutlineEye size={20} />
                                    )}
                                </span>
                            </div>
                            {errors.confirm && (
                                <p className="text-red-500 text-xs mt-1">{errors.confirm}</p>
                            )}
                        </div>
                    </>
                )}

                {/* Step 3 - Full Name */}
                {step === 3 && (
                    <div>
                        <label className="block text-sm font-medium mb-1">Username*</label>
                        <div className="relative">
                            <input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg bg-slate-50 pr-10
                  focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
                            />
                            {fullName.trim().length > 2 && (
                                <AiOutlineCheckCircle
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
                                    size={20}
                                />
                            )}
                        </div>
                        {errors.fullName && (
                            <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                        )}
                    </div>
                )}

                {/* Next / Finish button */}
                <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    onClick={handleNext}
                    className="w-full py-2 rounded-lg text-white font-medium 
            bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 
            shadow-md transition"
                >
                    {step < 3 ? "Continue" : "Sign Up"}
                </motion.button>
            </AuthLayout>
        </div>
    );
}
