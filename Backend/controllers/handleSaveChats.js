import { Chat } from '../models/chat.js'

const handleSaveChats = async (req, res) => {
    try {
        const { savePrompts, feature } = req.body
        const user = req.user;
        if (!savePrompts || !user) {
            return res.status(400).json({ success: false, message: 'user or prompts required  ' })
        }

        if (feature === undefined || feature === null) {
            return res.status(400).json({ success: false, message: 'Feature is required' });
        }

        const isExist = await Chat.findOne({ user_id: user.id, uid: savePrompts.uid });

        if (isExist) {
            await Chat.updateOne(
                { user_id: user.id, uid: savePrompts.uid },
                { $set: { prompts: savePrompts.prompts } }
            );
            return res.json({ success: true, message: "Chat updated successfully" });
        } else {
            const newChat = new Chat({
                user_id: user.id,
                uid: savePrompts.uid,
                prompts: savePrompts.prompts,
                feature: feature,
            });

            await newChat.save();
            return res.json({ success: true, message: "New chat created" });
        }
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Internal server error' })
    }
}

export default handleSaveChats;