import Post from '../models/Post.js';

export async function getSOS(req, res, next){
    try {
        const getSOS = await Post.find({ userId: req.userId }).sort({ createdAt: -1 }).lean();
        return res.status(200).json(getSOS);
    } catch (error) {
        console.error('Get SOS failed:', error);
    }
}

export async function postSOS(req, res, next){
    try {
        const message = 'Help me';

        const now = new Date();
        const date = now.toISOString().slice(0, 10); // YYYY-MM-DD
        const time = now.toTimeString().slice(0, 8); // HH:MM:SS

        const created = await Post.create({ message, date, time, userId: req.userId   });
        return res.status(201).json(created);
    } catch (error) {
        console.error('Create post failed:', error);
        return res.status(500).json({ error: 'Failed to create post', details: error.message });
    }
}