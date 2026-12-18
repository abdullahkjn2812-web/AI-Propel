import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { MdCheckCircleOutline, MdErrorOutline } from "react-icons/md";
import LoaderIcon from "./LoaderIcon";

const OTP_RESEND_COOLDOWN_SECONDS = 60;

const VerifyCode = ({ email, setStep }) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [resendTimer, setResendTimer] = useState(OTP_RESEND_COOLDOWN_SECONDS);
  const [responseMessage, setResponseMessage] = useState('')
  const [responseStatus, setResponseStatus] = useState(false)
  const [isResponse,setIsResponse]=useState(true)
  const [isResponseResend,setIsResponseResend]=useState(true)

  // countdown for resend
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setResponseMessage('');
    if (otp.length !== 6) {
      setError("Please enter the 6-digit code.");
      setResponseMessage("")
      return;
    }
    setError("");
    try {
      setIsResponse(false)
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/verify-otp`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, otp })
        }
      );
      setIsResponse(true)
      const result = await response.json();
      if (result.success) {
        setResponseStatus(result.success);
        setResponseMessage(result.message);
        setStep(3)
      } else {
        setResponseStatus(result.success);
        setResponseMessage(result.message);
      }
    } catch (error) {
      setIsResponse(true)
      setResponseStatus(false);
      setResponseMessage('Something went wrong. Try again');
    }

  };

  const handleResend = async () => {
    if (resendTimer > 0 || !isResponseResend) return;
    setOtp("");
    setError("");
    setResponseMessage('');
    try {
      setIsResponseResend(false)
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/resend-otp`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        }
      );
      setIsResponseResend(true)
      const result = await response.json();
      if (result.success) {
        setResponseStatus(result.success);
        setResponseMessage('A new code has been sent');
      } else {
        setResponseStatus(result.success);
        setResponseMessage(result.message);
      }
      setResendTimer(OTP_RESEND_COOLDOWN_SECONDS);
    } catch (error) {
      setIsResponseResend(true)
      setResponseStatus(false);
      setResponseMessage('Something went wrong. Try again');
    }

  };

  return (
    <div className="flex flex-col items-center w-full px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center mb-6"
      >

        <h1 className="text-2xl font-bold bg-clip-text text-transparent 
          bg-gradient-to-r from-indigo-500 to-purple-500">
          Verify your account
        </h1>
        <p className="text-sm text-gray-500 mt-1 text-center max-w-sm">
          Enter the 6-digit code we sent to your <span className="font-semibold">{email}</span>.
        </p>
      </motion.div>

      {(responseMessage && responseStatus === true) && (
        <div className="w-full max-w-md mx-auto flex items-center gap-2 border border-green-300 bg-green-50 text-green-700 rounded-xl px-4 py-3 shadow-sm">
          <MdCheckCircleOutline className="text-green-500 text-lg flex-shrink-0" />
          <span className="text-sm font-medium">{responseMessage}</span>
        </div>
      )}
      {(responseMessage && responseStatus === false) && (
        <div className="w-full max-w-md mx-auto flex items-center gap-2 border border-red-300 bg-red-50 text-red-700 rounded-xl px-4 py-3 shadow-sm">
          <MdErrorOutline className="text-red-500 text-lg flex-shrink-0" />
          <span className="text-sm font-medium">{responseMessage}</span> </div>
      )}


      <div className="space-y-5 w-full max-w-md">
        <div>
          <label className="block text-sm font-medium mb-1">Enter Code*</label>
          <div className="relative">
            <input
              type="text"
              value={otp}
              maxLength={6}
              placeholder="Enter 6-digit code"
              onChange={(e) => setOtp(e.target.value.replace(/\D/, ""))}
              className="w-full px-3 py-2 border rounded-lg bg-white
              focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none pr-10 tracking-widest text-center font-mono"
            />

            {otp.length === 6 && !error && (
              <AiOutlineCheckCircle
                size={20}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
              />
            )}
          </div>
          {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="w-full py-2 rounded-lg text-white font-medium 
          bg-gradient-to-r from-indigo-500 to-purple-500 
          hover:from-indigo-600 hover:to-purple-600 
          shadow-md transition flex justify-center"
          onClick={handleVerify}
        >
          {isResponse?'Verify Code':<LoaderIcon color='border-white' />}          
        </motion.button>

        <div className="flex justify-center items-center gap-2 text-sm mt-2">
          <button
            type="button"
            onClick={handleResend}
            disabled={resendTimer > 0 || !isResponseResend}
            className={`font-medium ${resendTimer > 0
              ? "text-gray-400 cursor-not-allowed"
              : "text-indigo-500 hover:underline"
              }`}
          >
            {isResponseResend?'Resend Code':<LoaderIcon color='border-slate-500'/>}
          </button>
          {resendTimer > 0 && (
            <span className="text-gray-500">({resendTimer}s)</span>
          )}
        </div>


      </div>
    </div>
  );
};

export default VerifyCode;
