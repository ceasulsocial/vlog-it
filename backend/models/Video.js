const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    tags: { type: String },
    videoUrl: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

     likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    views: {type: Number, default: 0}
}, { timestamps: true });

module.exports = mongoose.model('Video', videoSchema);