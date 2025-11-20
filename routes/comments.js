const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { addComment, getComments, deleteComment } = require('../controllers/comment');

// Public route
router.get('/:postId', getComments);

// Protected routes
router.post('/:postId', verifyToken, addComment);
router.delete('/:id', verifyToken, deleteComment);

module.exports = router;
