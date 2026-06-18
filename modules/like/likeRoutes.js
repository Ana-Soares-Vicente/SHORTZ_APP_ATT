const express = require("express");
const router = express.Router();
const likeController = require("./likeController");
const asyncHandler = require("../../middlewares/asyncHandler");
const { isAuthenticated } = require("../../middlewares/auth");
// Rota para alternar o like (curtir/descurtir)
// Rota para alternar o like (curtir/descurtir) - // Adicionado asyncHandler
router.post(
  "/video/:videoId/toggle-like",
  isAuthenticated,
  asyncHandler(likeController.toggleLike)
);
// Rota para verificar o status do like de um vídeo para o usuário logado - // Adicionado asyncHandler
router.get(
  "/video/:videoId/like-status",
  isAuthenticated,
  asyncHandler(likeController.checkLikeStatus),
);

module.exports = router;
