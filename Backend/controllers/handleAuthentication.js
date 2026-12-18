import dotenv from 'dotenv';
dotenv.config();

import bcrypt from 'bcryptjs';
import { User } from '../models/users.js';
import nodemailer from 'nodemailer';
import { UserOtp } from '../models/usersotp.js';
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import { ResetToken } from '../models/resetPasswordToken.js';


//set email tranporter smtp
const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    }
});

const OTP_RESEND_COOLDOWN_MS = 60_000;
const OTP_MAX_ATTEMPTS = 5;
const OTP_ATTEMPT_LIMIT_MESSAGE = 'Too many failed attempts. Please request a new OTP.';

const sendOTPVerificationEmail = async ({ email }) => {
    const otp = String(crypto.randomInt(100000, 1000000));
    const hashOTP = await bcrypt.hash(otp, 12);
    await UserOtp.init();
    const now = Date.now();
    await UserOtp.updateOne(
        { email, createdAt: { $lte: new Date(now - OTP_RESEND_COOLDOWN_MS) } },
        {
            $set: {
                otp: hashOTP,
                createdAt: new Date(now),
                expireAt: new Date(now + 2 * 60000),
                attempts: 0,
                used: false
            }
        },
        { upsert: true }
    );

    try {
        //mail options
        const mailOptions = {
            from: '"AI - Propel" <fromswiftlogix@gmail.com>',
            to: email,
            subject: 'Verify your email',
            html: `<p>Your email verfication OTP <b>${otp}</b></p> <p>Expire after 2 minutes</p>
          <p>Best regards,<br>
          <strong>The AI - Propel Team</strong>`
        }

        await transporter.sendMail(mailOptions)
        return true;

    } catch (error) {
        console.error("Error sending OTP email:", error);
        return false;
    }
}

const sendRestLink = async (email) => {
    try {
        const resetToken = crypto.randomBytes(32).toString("hex");
        const resetLink = `${process.env.SERVER_URL}/api/auth/reset-password?token=${resetToken}`;

        const newResetToken = new ResetToken({
            email: email,
            token: resetToken,
            createdAt: Date.now(),
            expireAt: Date.now() + 3600000
        })
        await newResetToken.save();

        //mail options
        const mailOptions = {
            from: '"AI - Propel" <fromswiftlogix@gmail.com>',
            to: email,
            subject: "Password Reset Request",
            html: `
                   <p>You requested a password reset</p>
                   <p>Click this link to reset your password:</p>
                   <a href="${resetLink}">${resetLink}</a>
                   <p>This link will expire in 1 hour.</p>`,
        }

        await transporter.sendMail(mailOptions)
        return true;
    } catch (error) {
        console.error("Error sending reset link:", error);
        return false;
    }
}


const handleSignUp = async (req, res) => {
    try {
        const { username, email, password, confirm } = req.body;
        

        if (!username || !email || !password || !confirm) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        if (password !== confirm) {
            return res.status(400).json({ success: false, message: "Passwords do not match" });
        }

        const lowercaseEmail = email.toLowerCase();
       
        // Check if user already exists
        const existingUser = await User.findOne({ email: lowercaseEmail });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "Email already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);
        
        const newUser = new User({ username, email: lowercaseEmail, password: hashPassword });
        await newUser.save();
        

        const token = jwt.sign(
            { id: newUser._id, email: newUser.email, name: newUser.username },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            token,
            user: {
                id: newUser._id,
                name: newUser.username,
                email: newUser.email,
            }
        });
    } catch (error) {
        console.error("Error in handleSignUp:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};

const handleValidateEmail = async (req, res) => {
    try {
        const { email } = req.body;
        const lowercaseEmail = email.toLowerCase();
        const user = await User.findOne({ email: lowercaseEmail });
        if (user) {
            return res.json({ valid: false });
        }
        return res.json({ valid: true });
    } catch (error) {
        console.error("Error in handleValidateEmail:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


const handleSignIn = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const lowercaseEmail = email.toLowerCase();
        const user = await User.findOne({ email: lowercaseEmail });
        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: user._id, email: user.email, name: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.username,
                email: user.email,
            }
        });

    } catch (error) {
        console.error("Error in handleSignIn:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }

}


const handleOTPSend = async (req, res) => {
    try {
        const { email } = req.body;

        if (typeof email !== 'string' || !email) {
            return res.status(400).json({ success: false, message: 'Email is required' });
        }

        const isOTPSend = await sendOTPVerificationEmail({ email })
        if (!isOTPSend) {
            return res.json({ success: false, message: 'OTP not sent' })
        }

        return res.json({ success: true, message: 'OTP sent' })

    } catch (error) {
        // A recent issuance makes the upsert collide with the unique email index.
        if (error.code === 11000 && error.keyPattern?.email) {
            return res.status(429).json({ success: false, message: 'Please wait 60 seconds before requesting a new OTP.' });
        }
        console.error("Error in handleOTPSend:", error);
        return res.status(500).json({ success: false, message: "OTP not sent" })
    }
}

const hanldeResendOTP = handleOTPSend;


const handleVerifyCode = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (typeof email !== 'string' || !email || typeof otp !== 'string' || !/^\d{6}$/.test(otp)) {
            return res.status(400).json({ success: false, message: 'Email or OTP code required' });
        }

        // Reserve one attempt before comparing, so concurrent requests share the same cap.
        const userotp = await UserOtp.findOneAndUpdate(
            {
                email,
                used: { $ne: true },
                expireAt: { $gt: new Date() },
                $or: [{ attempts: { $lt: OTP_MAX_ATTEMPTS } }, { attempts: { $exists: false } }]
            },
            { $inc: { attempts: 1 } },
            { new: true }
        );
        if (!userotp) {
            const currentOtp = await UserOtp.findOne({ email });
            if (!currentOtp || currentOtp.used) {
                return res.json({ success: false, message: 'Email not exist' });
            }
            if (currentOtp.expireAt <= new Date()) {
                return res.json({ success: false, message: 'OTP expired' });
            }
            if (currentOtp.attempts >= OTP_MAX_ATTEMPTS) {
                return res.status(429).json({ success: false, message: OTP_ATTEMPT_LIMIT_MESSAGE });
            }
            return res.json({ success: false, message: 'Invalid OTP' });
        }

        const ismatched = await bcrypt.compare(otp, userotp.otp);
        if (!ismatched) {
            if (userotp.attempts >= OTP_MAX_ATTEMPTS) {
                return res.status(429).json({ success: false, message: OTP_ATTEMPT_LIMIT_MESSAGE });
            }
            return res.json({ success: false, message: 'Invalid OTP' });
        }

        const { modifiedCount } = await UserOtp.updateOne(
            { _id: userotp._id, otp: userotp.otp, used: { $ne: true }, expireAt: { $gt: new Date() } },
            { $set: { used: true } }
        );
        if (!modifiedCount) {
            return res.json({ success: false, message: 'Invalid OTP' });
        }

        return res.json({ success: true, message: 'OTP verified' })

    } catch (error) {
        console.error("Error in handleVerifyCode:", error);
        return res.status(500).json({ success: false, message: 'Internal Server error' });
    }
}

const handleSignout = async (req, res) => {
    return res.json({
        success: true,
        message: "Logged out successfully"
    });
}

const handleResetLink = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(401).json({ success: false, message: 'Email required' });
        }

        const isExist = await User.findOne({ email: email });
        if (!isExist) {
            return res.json({ success: false, message: 'Email is not exist' });
        }

        await ResetToken.deleteMany({ email: email })

        const isSend = await sendRestLink(email);
        if (!isSend) {
            return res.json({ success: false, message: 'Reset link not sent' })
        }


        return res.json({ success: true, message: 'Reset link sent. Please check your inbox.' })
    } catch (error) {
        console.error("Error in handleResetLink:", error);
        return res.json({ success: false, message: 'Internal server error' })
    }
}


const handleResetPassword = async (req, res) => {
    try {
        const { token } = req.query;

        if (!token) {
            return res.json({ success: false, message: 'Token not provided' });
        }

        const isExistToken = await ResetToken.findOne({ token: token });
        if (!isExistToken) {
            return res.json({ success: false, message: 'Invalid Token' });
        }

        if (Date.now() > isExistToken.expireAt) {
            return res.json({ success: false, message: 'Link is expired' });
        }

        res.cookie("resetToken", isExistToken.token, {
            httpOnly: true,
            secure: true,
            sameSite: "None",
            maxAge: 15 * 60 * 1000
        });
        res.cookie("resetEmail", isExistToken.email, {
            httpOnly: true,
            secure: true,
            sameSite: "None",
            maxAge: 15 * 60 * 1000
        });

        return res.redirect(`${process.env.CLIENT_URL}/new-password`);

    } catch (error) {
        console.error("Error in handleResetPassword:", error);
        return res.status(500).json({ success: false, message: 'Internal server error' })
    }
}

const handleCreateNewPassword = async (req, res) => {
    try {
        const { password, confirm } = req.body;
        if (!password || !confirm) {
            return res.status(400).json({ success: false, message: "All fields required" });
        }

        if (password !== confirm) {
            return res.status(400).json({ success: false, message: "Passwords do not match" });
        }

        const token = req.cookies.resetToken;
        const email = req.cookies.resetEmail;

        if (!token || !email) {
            return res.status(400).json({ success: false, message: "Invalid or expired reset link" });
        }

        const isExistToken = await ResetToken.findOne({ token });
        if (!isExistToken || Date.now() > isExistToken.expireAt) {
            return res.status(401).json({ success: false, message: "Invalid or expired reset link" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid or expired reset link" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        await User.updateOne({ email }, { $set: { password: hashPassword } });
        await ResetToken.deleteMany({ email });

        res.clearCookie("resetToken", {
            httpOnly: true,
            secure: true,
            sameSite: "None",
            path: "/",
        });

        res.clearCookie("resetEmail", {
            httpOnly: true,
            secure: true,
            sameSite: "None",
            path: "/",
        });

        return res.status(200).json({ success: true, message: "New Password Created" });
    } catch (error) {
        console.error("Error in handleCreateNewPassword:", error);
        return res.status(500).json({ success: false, message: 'Internal server error' })
    }
}

export {
    handleSignIn, handleSignUp, handleResetPassword,
    handleValidateEmail, handleOTPSend, hanldeResendOTP
    , handleVerifyCode, handleSignout, handleResetLink,
    handleCreateNewPassword
}