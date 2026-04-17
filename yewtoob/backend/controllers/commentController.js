// controllers/commentController.js

const Comment = require('../models/Comment');

// GET /api/comments/:videoId
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ videoId: req.params.videoId })
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// POST /api/comments
exports.addComment = async (req, res) => {
  try {
    const { videoId, username, text } = req.body;

    if (!videoId || !username || !text)
      return res.status(400).json({ message: 'videoId, username, and text are required' });

    const comment = await Comment.create({ videoId, username, text });
    res.status(201).json({ message: 'Comment added', comment });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
