import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible, AiOutlineCheckCircle } from "react-icons/ai";
import AuthLayout from "../components/AuthLayout";
import { motion } from "framer-motion";
import { MdErrorOutline, MdCheckCircleOutline } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import LoaderIcon from "../components/LoaderIcon";


const CreateNewPasswordPage = () => {
    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [errors, setErrors] = useState({ password: '', confirm: '' });
    const [serverResponseMsg, setServerResponseMsg] = useState('');
    const [responseStatus, setResponseStatus] = useState(false);
    const [isResponse,setIsResponse]=useState(true)
    const navigate=useNavigate();


    const handlePassword = (e) => {
        setErrors({ password: '' });
        setPassword(e.target.value);
    }

    const handleConfirm = (e) => {
        setErrors({ confirm: '' });
        setConfirm(e.target.value);
    }
    const handleSave = async () => {

        if (!password) {
            setErrors((prev) => ({ ...prev, password: 'New Password is required*' }))
            return
        }
        if (!passwordRegex.test(password)) {
            setErrors((prev) => ({ ...prev, password: 'New Password must be 8+ chars, with uppercase, lowercase, number, special char.' }))
            return;
        }

        if (!confirm) {
            setErrors((prev) => ({ ...prev, confirm: 'Confrim New Password is required*' }))
            return
        }
        if (password !== confirm) {
            setErrors((prev) => ({ ...prev, confirm: 'Passwords do not match' }))
            return
        }

        try {
            setIsResponse(false)
            const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/create-new-password`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ password, confirm })
                }
            )
            setIsResponse(true)
            const result = await response.json();
            if (result.success) {
                setResponseStatus(result.success)
                setServerResponseMsg(result.message);
            } else {
                setResponseStatus(result.success)
                setServerResponseMsg(result.message);
            }
        } catch (error) {
            setIsResponse(true)
            setResponseStatus(false)
            setServerResponseMsg('Something went wrong. Try again!')
        }

    }

    return (
        <div>
            <AuthLayout
                subtitle={`Create a new password`}
                children={
                    <>
                        {(serverResponseMsg && responseStatus === false) &&
                            <div className="w-full max-w-md mx-auto flex items-center gap-2 border border-red-300 bg-red-50 text-red-700 rounded-xl px-4 py-3 shadow-sm">
                                <MdErrorOutline className="text-red-500 text-lg flex-shrink-0" />
                                <span className="text-sm font-medium">{serverResponseMsg}</span>
                            </div>
                        }
                        {(serverResponseMsg && responseStatus === true) &&
                            <div className="w-full max-w-md mx-auto flex items-center gap-2 border border-green-300 bg-green-50 text-green-700 rounded-xl px-4 py-3 shadow-sm">
                                <MdCheckCircleOutline className="text-green-500 text-lg flex-shrink-0" />
                                <span className="text-sm font-medium">{serverResponseMsg}</span>
                            </div>
                        }
                        <div className={`${responseStatus && 'hidden'}`}>
                            <label className="block text-sm font-medium mb-1">New Password*</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={handlePassword}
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

                        <div className={`${responseStatus && 'hidden'}`}>
                            <label className="block text-sm font-medium mb-1">Confirm New Password*</label>
                            <div className="relative">
                                <input
                                    type={showConfirm ? "text" : "password"}
                                    value={confirm}
                                    onChange={handleConfirm}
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
                }



                footer=
                {(serverResponseMsg && responseStatus === true) ? (
                    < div className="mt-6 text-center text-sm">
                        <button
                            onClick={() => (navigate("/auth/signin"))}
                            className="text-indigo-600 hover:underline"
                        >
                            Back to Sign In
                        </button>
                    </div>) : (
                    <motion.button
                        whileTap={{ scale: 0.97 }}
                        type="submit"
                        onClick={handleSave}
                        className="w-full py-2 rounded-lg text-white font-medium 
                        bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 
                        shadow-md transition flex justify-center"
                    >
                        {isResponse?'Save':<LoaderIcon color='border-white' />}
                    </motion.button>
                )
                }
            />
        </div >
    )
}


export default CreateNewPasswordPage;