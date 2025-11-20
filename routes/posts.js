const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { createPost, getPosts, getPost, updatePost, deletePost } = require('../controllers/post');

// Public routes
router.get('/', getPosts);
router.get('/:id', getPost);

// Protected routes
router.post('/', verifyToken, createPost);
router.patch('/:id', verifyToken, updatePost);
router.delete('/:id', verifyToken, deletePost);

module.exports = router;
