// src/pages/Auth/SignUp.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { AiOutlineEye, AiOutlineEyeInvisible, AiOutlineCheckCircle } from "react-icons/ai";
import AuthLayout from "./AuthLayout";
import Navbar from "./Navbar";
import { NavLink } from "react-router-dom";
import VerifyCode from "./VerifiyCode";
import { useNavigate } from "react-router-dom";
import LoaderIcon from "./LoaderIcon";

export default function SignUp() {
    const [step, setStep] = useState(1);
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [errors, setErrors] = useState({});
    const [isResponse, setIsResponse] = useState(true)

    const emailRegex = /^\S+@\S+\.\S+$/;
    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


    const handleEmail = async (e) => {
        setErrors({});
        setEmail(e.target.value);
        if (!emailRegex.test(e.target.value)) {
            setErrors((prev) => ({ ...prev, email: 'Enter a valid email' }));
            return;
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/validate-email`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: e.target.value }),
            });
            const data = await response.json();
            if (data.valid) {
                setErrors((prev) => ({ ...prev, email: '' }));
            } else {
                setErrors((prev) => ({ ...prev, email: 'Email is already exist' }));
            }
        } catch (error) {

        }
    }

    const validateStep = () => {
        const newErrors = {};
        if (step === 1) {
            if (!email.trim()) newErrors.email = "Email is required*";
            else if (!emailRegex.test(email)) newErrors.email = "Enter a valid email";
        }
        if (step === 3) {
            if (!password) newErrors.password = "Password is required*";
            else if (!passwordRegex.test(password))
                newErrors.password = "Password must be 8+ chars, with uppercase, lowercase, number, special char.";
            if (password !== confirm) newErrors.confirm = "Passwords do not match";
        }
        if (step === 4) {
            if (!username.trim()) newErrors.username = "Username is required*";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignup = async () => {
        try {
            setIsResponse(false)
            const response = await fetch(`${import.meta.env.VITE_API_URL}/user-signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password, confirm }),
            });
            setIsResponse(true)
            if (!response.ok) {
                alert(result.message);
            }

            const result = await response.json();
            if (result.success) {
                localStorage.setItem('token', result.token)
                navigate('/')
            } else {
                alert(result.message);
            }
        } catch (error) {
            setIsResponse(true)
            alert('An error occurred. Please try again later.');
        }
    }

    const handleSendOTP = async () => {
        try {
            setIsResponse(false)
            const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/send-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });
            setIsResponse(true)
            const result = await response.json();
            if (result.success) {
                setStep(2);
            } else {
                alert('not send')
            }
        } catch (error) {
            setIsResponse(true)
        }
    }


    const handleNext = (e) => {
        e.preventDefault();
        if (errors.email) return

        if (validateStep()) {
            if (step < 4 && step !== 1) setStep(step + 1);
            else if (step === 1) {
                handleSendOTP();
            }
            else {
                handleSignup();
            }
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
                                onChange={handleEmail}
                                className="w-full px-3 py-2 border rounded-lg bg-slate-50 pr-10
                  focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
                            />
                            {(emailRegex.test(email) && !errors.email) && (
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

                {step === 2 && <VerifyCode email={email} setStep={setStep} />}


                {/* Step 2 - Password + Confirm */}
                {step === 3 && (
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
                {step === 4 && (
                    <div>
                        <label className="block text-sm font-medium mb-1">Username*</label>
                        <div className="relative">
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg bg-slate-50 pr-10
                  focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none"
                            />
                            {username.trim().length > 2 && (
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
                {step != 2 && (
                    <motion.button
                        whileTap={{ scale: 0.97 }}
                        type="submit"
                        onClick={handleNext}
                        className="w-full py-2 rounded-lg text-white font-medium flex justify-center
            bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 
            shadow-md transition"
                    >
                        {step < 4 ? (
                            isResponse ? "Continue" : <LoaderIcon color='border-white' />
                        ) : (
                            isResponse ? "Sign Up" : <LoaderIcon color='border-white' />
                        )}
                    </motion.button>
                )}
            </AuthLayout>
        </div>
    );
}
