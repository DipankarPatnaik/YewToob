// controllers/videoController.js

const Video = require('../models/Video');

// GET /api/videos
exports.getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// GET /api/videos/:id
exports.getVideoById = async (req, res) => {
  try {
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(404).json({ message: 'Video not found' });
    }
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    // Increment view count
    video.views += 1;
    await video.save();

    res.json(video);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// POST /api/videos
exports.uploadVideo = async (req, res) => {
  try {
    const { title, description, thumbnailUrl, videoUrl, channelName, category, duration } = req.body;

    if (!title || !thumbnailUrl || !videoUrl || !channelName)
      return res.status(400).json({ message: 'Title, thumbnail, video URL, and channel name are required' });

    const video = await Video.create({
      title,
      description,
      thumbnailUrl,
      videoUrl,
      channelName,
      category: category || 'General',
      duration: duration || '0:00',
      uploadedBy: req.user?.id
    });

    res.status(201).json({ message: 'Video uploaded successfully', video });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// GET /api/videos/search?q=keyword
exports.searchVideos = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ message: 'Search query required' });

    const videos = await Video.find({
      $or: [
        { title:       { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { channelName: { $regex: q, $options: 'i' } },
        { category:    { $regex: q, $options: 'i' } }
      ]
    }).sort({ views: -1 });

    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// PUT /api/videos/:id/like
exports.likeVideo = async (req, res) => {
  try {
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(404).json({ message: 'Video not found' });
    }
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });
    video.likes += 1;
    await video.save();
    res.json({ likes: video.likes });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
