import express from 'express'
import {
    handleResetPassword, handleSignIn,
    handleSignUp, handleValidateEmail,
    handleOTPSend, hanldeResendOTP, handleVerifyCode
    , handleSignout,handleResetLink,
    handleCreateNewPassword
} from '../controllers/handleAuthentication.js';
import authMiddleware from '../controllers/authMiddleware.js';
import { handleProfile } from '../controllers/handleProfile.js';
import { authLimiter, otpLimiter } from '../middlewares/rateLimiter.js';
const router = express.Router();


router.post('/user-signup', authLimiter, handleSignUp);
router.post('/user-signin', authLimiter, handleSignIn);
router.post('/reset-password', authLimiter, handleResetPassword);
router.post('/auth/validate-email', authLimiter, handleValidateEmail);
router.post('/auth/send-otp', otpLimiter, handleOTPSend);
router.post('/auth/resend-otp', otpLimiter, hanldeResendOTP)
router.post('/auth/verify-otp', otpLimiter, handleVerifyCode)
router.get('/auth/profile', authMiddleware, handleProfile)
router.get('/auth/signout', handleSignout);
router.post('/auth/reset-link', authLimiter, handleResetLink);
router.get('/auth/reset-password', authLimiter, handleResetPassword)
router.post('/auth/create-new-password', authLimiter, handleCreateNewPassword)

export const Authentication = router;