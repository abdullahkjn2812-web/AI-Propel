import express from 'express'
import {
    handleResetPassword, handleSignIn,
    handleSignUp, handleValidateEmail,
    handleOTPSend, hanldeResendOTP, handleVerifyCode
    , handleSignout
} from '../controllers/handleAuthentication.js';
import authMiddleware from '../controllers/authMiddleware.js';
import { handleProfile } from '../controllers/handleProfile.js';
const router = express.Router();


router.post('/user-signup', handleSignUp);
router.post('/user-signin', handleSignIn);
router.post('/reset-password', handleResetPassword);
router.post('/auth/validate-email', handleValidateEmail);
router.post('/auth/send-otp', handleOTPSend);
router.post('/auth/resend-otp', hanldeResendOTP)
router.post('/auth/verify-otp', handleVerifyCode)
router.get('/auth/profile', authMiddleware, handleProfile)
router.get('/auth/signout', handleSignout)

export const Authentication = router;