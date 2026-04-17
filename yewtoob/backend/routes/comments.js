// routes/comments.js

const express     = require('express');
const router      = express.Router();
const commentCtrl = require('../controllers/commentController');

router.get('/:videoId', commentCtrl.getComments);
router.post('/',        commentCtrl.addComment);

module.exports = router;
