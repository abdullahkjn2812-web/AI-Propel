import { Chat } from '../models/chat.js'

const handleGetChats = async (req, res) => {
    try {
        const user = req.user;
        if (!user) {
            return res.status(400).json({ success: false, message: 'user required' })
        }

        const chats = await Chat.find({ user_id: user.id });

        if (chats.length > 0) {
            return res.json({ success: true, chats: chats.reverse() });
        }

        return res.json({ success: false, message: 'Chats not found' })
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Internal server error' })
    }
}

export default handleGetChats;