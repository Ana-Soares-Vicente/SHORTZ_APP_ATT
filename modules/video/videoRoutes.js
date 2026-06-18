var express = require("express");
var router = express.Router();
const { uploadValidator } = require("./videoValidator");
const videoController = require("./videoController");
const { isAuthenticated } = require("../../middlewares/auth");
const videoMulter = require("../../middlewares/videoMulter"); // Rota para exibir o formulário de upload de vídeo (protegida por autenticação)
const asyncHandler = require("../../middlewares/asyncHandler"); // NOVA IMPORTAÇÃO
router.get("/upload", isAuthenticated, videoController.renderUploadPage);
router.post(
  "/upload",
  isAuthenticated,
  videoMulter.fields([
    { name: "video", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  uploadValidator,
  asyncHandler(videoController.uploadVideo),
);
router.get(
  "/video/:id/stream",
  isAuthenticated,
  asyncHandler(videoController.streamVideo),
);
router.get(
  "/video/:id",
  isAuthenticated,
  asyncHandler(videoController.renderVideoPage),
);

module.exports = router;
