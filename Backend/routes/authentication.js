import express from 'express'
import { handleResetPassword, handleSignIn, handleSignUp, handleValidateEmail } from '../controllers/handleAuthentication.js';
const router = express.Router();

router.post('/user-signup', handleSignUp);
router.post('/user-signin', handleSignIn);
router.post('/reset-password', handleResetPassword);
router.post('/auth/validate-email', handleValidateEmail);

export const Authentication = router;