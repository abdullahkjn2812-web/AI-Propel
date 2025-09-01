import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AiOutlineCheckCircle } from "react-icons/ai";

const VerifyCode = ({email,setStep}) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [resendTimer, setResendTimer] = useState(30); 

  // countdown for resend
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleVerify =async (e) => {
     e.preventDefault();
    
    if (otp.length !== 6) {
      setError("Please enter the 6-digit code.");
      setMessage("");
      return;
    }
    setError("");
    try {
        const response=await fetch(`${import.meta.env.VITE_API_URL}/auth/verify-otp`,
            {
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({email,otp})
            }
        );

        const result=await response.json();
        if(result.success){
              setMessage(result.message)
              setStep(3)
        }else{
              setMessage(result.message)
        }
    } catch (error) {
        setMessage("Something went wrong. Try later!")
    }
   
  };

  const handleResend =async () => {
    if (resendTimer > 0) return; 
    setOtp("");
    setError("");
     try {
        const response=await fetch(`${import.meta.env.VITE_API_URL}/auth/resend-otp`,
            {
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body:JSON.stringify({email})
            }
        );

        const result=await response.json();
        if(result.success){
              setMessage(`A new code has been sent to your ${email}.`);
        }else{
              setMessage(result.message)
        }
        setResendTimer(30);
    } catch (error) {
        setMessage("Something went wrong. Try later!")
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
          shadow-md transition"
          onClick={handleVerify}
        >
          Verify Code
        </motion.button>

        <div className="flex justify-center items-center gap-2 text-sm mt-2">
          <button
            type="button"
            onClick={handleResend}
            disabled={resendTimer > 0}
            className={`font-medium ${
              resendTimer > 0
                ? "text-gray-400 cursor-not-allowed"
                : "text-indigo-500 hover:underline"
            }`}
          >
            Resend Code
          </button>
          {resendTimer > 0 && (
            <span className="text-gray-500">({resendTimer}s)</span>
          )}
        </div>

        {message && (
          <p className="text-green-500 text-sm mt-2 text-center">{message}</p>
        )}
      </div>
    </div>
  );
};

export default VerifyCode;
