const express = require('express');
const router = express.Router();
const feedController = require('../controllers/feedController');

// Landing page: /feed
router.get('/', feedController.getFeed);

// Create new post
router.post('/', feedController.createFeed);

// Show one post
router.get('/:id', feedController.getFeedById);

// Edit form
router.get('/edit/:id', feedController.getEditFeed);

// Update post
router.put('/edit/:id', feedController.updateFeed);

// Delete post
router.delete('/:id', feedController.deleteFeed);

module.exports = router;
