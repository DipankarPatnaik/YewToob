// routes/videos.js

const express   = require('express');
const router    = express.Router();
const videoCtrl = require('../controllers/videoController');
const auth      = require('../middleware/auth');

// Public
router.get('/search', videoCtrl.searchVideos);  // must be before /:id
router.get('/',       videoCtrl.getAllVideos);
router.get('/:id',    videoCtrl.getVideoById);

// Protected
router.post('/',          auth, videoCtrl.uploadVideo);
router.put('/:id/like',   videoCtrl.likeVideo);

module.exports = router;
