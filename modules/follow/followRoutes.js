const express = require('express');
const router = express.Router();
const followController = require('./followController');
const { isAuthenticated } = require('../../middlewares/auth');
const asyncHandler = require('../../middlewares/asyncHandler');

router.post('/user/:userId/follow', isAuthenticated, asyncHandler(followController.toggleFollow));
router.get('/user/:userId/follow-status', isAuthenticated, asyncHandler(followController.getFollowStatus));

module.exports = router;
