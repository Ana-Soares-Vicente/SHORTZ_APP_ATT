const followService = require('./followService');

exports.toggleFollow = async (req, res) => {
  const followerId = req.session.user.id;
  const followingId = req.params.userId;
  const result = await followService.toggleFollow(followerId, followingId);
  res.status(200).json(result);
};

exports.getFollowStatus = async (req, res) => {
  const followerId = req.session.user.id;
  const followingId = req.params.userId;
  const following = await followService.isFollowing(followerId, followingId);
  res.status(200).json({ following });
};
