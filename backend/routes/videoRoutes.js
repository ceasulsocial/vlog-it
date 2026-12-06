const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/save', authMiddleware, async (req, res) => {
    try {
        const { title, description, videoUrl, tags } = req.body;

        if (!videoUrl) {
            return res.status(400).json({ message: "No video URL provided" });
        }

        const newVideo = new Video({
            title,
            description,
            tags,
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

router.get('/all', async (req, res) => {
    try {
        const videos = await Video.find()
            .populate('user', 'username') 
            .sort({ createdAt: -1 });
        res.json(videos);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error fetching feed" });
    }
});

router.put('/like/:id', authMiddleware, async (req, res) => {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) return res.status(404).json({ message: "Video not found" });

        const index = video.likes.indexOf(req.user.id);

        if (index === -1) {
            video.likes.push(req.user.id); 
        } else {
            video.likes.splice(index, 1); 
        }

        await video.save();
        res.json({ likes: video.likes });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

router.put('/view/:id', async (req, res) => {
    try {
        const video = await Video.findByIdAndUpdate(
            req.params.id, 
            { $inc: { views: 1 } },
            { new: true } 
        );
        if (!video) return res.status(404).json({ message: "Video not found" });
        
        res.json({ views: video.views });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const video = await Video.findById(req.params.id).populate('user', 'username');
        if (!video) return res.status(404).json({ message: "Video not found" });
        res.json(video);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;