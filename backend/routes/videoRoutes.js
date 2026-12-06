const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const authMiddleware = require('../middleware/authMiddleware');
const mongoose = require('mongoose');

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

router.delete('/:id', authMiddleware, async (req, res) => {
    console.log("DELETE ROUTE HIT! ID:", req.params.id);
    try {
        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({ message: "Video not found" });
        }

        if (video.user.toString() !== req.user.id) {
            return res.status(401).json({ message: "Not authorized to delete this video" });
        }

        await video.deleteOne();
        res.json({ message: "Video removed from database" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error during deletion" });
    }
});

module.exports = router;