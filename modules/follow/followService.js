const Follow = require('./followModel');
const User = require('../user/userModel');

async function toggleFollow(followerId, followingId) {
  followingId = parseInt(followingId);
  if (followerId === followingId) {
    throw new Error("Você não pode seguir a si mesmo.");
  }
  const existingFollow = await Follow.findOne({ where: { followerId, followingId } });
  if (existingFollow) {
    await existingFollow.destroy();
    await User.decrement('followersCount', { where: { id: followingId } });
    await User.decrement('followingCount', { where: { id: followerId } });
    return { following: false };
  } else {
    await Follow.create({ followerId, followingId });
    await User.increment('followersCount', { where: { id: followingId } });
    await User.increment('followingCount', { where: { id: followerId } });
    return { following: true };
  }
}

async function isFollowing(followerId, followingId) {
  const follow = await Follow.findOne({ where: { followerId, followingId } });
  return !!follow;
}

module.exports = { toggleFollow, isFollowing };
