import bcrypt from 'bcryptjs';
import { User } from '../models/users.js'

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

        const salt = bcrypt.genSaltSync(10);
        const hashPassword = bcrypt.hashSync(password, salt);

        const newUser = new User({ username, email: lowercaseEmail, password: hashPassword });
        await newUser.save();

        return res.status(201).json({ success: true, message: "User created successfully" });
    } catch (error) {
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
        return res.status(500).json({ message: "Internal server error" });
    }
};


const handleSignIn =async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({success:false, message: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({success:false, message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) { 
            return res.status(401).json({success:false, message: "Invalid email or password" });
        }

        return res.status(200).json({success:true, message: "Login successful" });

    } catch (error) {
        return res.status(500).json({success:false, message: "Internal server error" });
    }

}

const handleResetPassword = (req, res) => {
    res.json({ message: 'Password reset link sent' });
};

export { handleSignIn, handleSignUp, handleResetPassword, handleValidateEmail }