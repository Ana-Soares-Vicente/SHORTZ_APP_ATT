const Video = require("./videoModel");
const User = require("../user/userModel");
const Like = require("../like/likeModel");
const Follow = require("../follow/followModel");
const fs = require("fs");
const path = require("path");
const { Op, literal } = require("sequelize");
async function uploadVideo(title, description, videoFile, thumbnailFile, userId) {
if (!videoFile || !thumbnailFile) {
throw new Error("Por favor, envie o vídeo e a capa.");
}
const newVideo = await Video.create({
title,
description,
videoPath: videoFile.filename,
thumbnailPath: thumbnailFile.filename,
userId,
});
await User.increment("videosCount", { where: { id: userId } });
return newVideo;
}
async function streamVideo(videoId) {
const video = await Video.findByPk(videoId);
if (!video) {
throw new Error("Vídeo não encontrado.");
}
await video.increment("views");
return video;
}
async function getAllVideos() {
const videos = await Video.findAll({
include: [{
model: User,
attributes: ["id", "username", "fullName", "profilePicture"]
}],
order: [["createdAt", "DESC"]],
limit: 20
});
return videos;
}
async function getVideoDetails(videoId, currentUserId = null) {
const video = await Video.findByPk(videoId, {
include: [{
model: User,
attributes: ["id", "username", "fullName", "profilePicture"]
}],
attributes: {
include: [
[literal("(SELECT COUNT(*) FROM `likes` WHERE `likes`.`video_id` = `Video`.`id`)"), "likesCount"],
[literal("(SELECT COUNT(*) FROM `comments` WHERE `comments`.`video_id` = `Video`.`id`)"), "commentsCount"]
]
}
});
if (!video) {
throw new Error("Vídeo não encontrado.");
}
let isLiked = false;
if (currentUserId) {
const existingLike = await Like.findOne({ where: { userId: currentUserId, videoId } });
isLiked = !!existingLike;
}
return { video, isLiked };
}
async function getFeedVideos(currentUserId) {
  if (!currentUserId) {
    return { videos: await getAllVideos(), isPrioritized: false };
  }
  const following = await Follow.findAll({
    where: { followerId: currentUserId },
    attributes: ['followingId']
  });
  if (following.length === 0) {
    return { videos: await getAllVideos(), isPrioritized: false };
  }
  const followingIds = following.map(f => f.followingId);
  const videos = await Video.findAll({
    where: { userId: { [Op.in]: followingIds } },
    include: [{ model: User, attributes: ["id", "username", "fullName", "profilePicture"] }],
    order: [["createdAt", "DESC"]],
    limit: 20
  });
  return { videos, isPrioritized: true };
}
module.exports = {
uploadVideo,
streamVideo,
getAllVideos,
getVideoDetails,
getFeedVideos
};