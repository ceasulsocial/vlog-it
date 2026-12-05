const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/save', authMiddleware, async (req, res) => {
    try {
        const { title, description, videoUrl } = req.body;

        if (!videoUrl) {
            return res.status(400).json({ message: "No video URL provided" });
        }

        const newVideo = new Video({
            title,
            description,
            videoUrl,
            user: req.user.id 
        });

        await newVideo.save();
        res.status(201).json({ message: "Video saved successfully!", video: newVideo });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error during save" });
    }
});

router.get('/my-videos', authMiddleware, async (req, res) => {
    try {
        const videos = await Video.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(videos);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error fetching videos" });
    }
});

module.exports = router;