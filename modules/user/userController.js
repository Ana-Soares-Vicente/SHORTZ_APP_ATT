const userService = require("./userService");
const videoService = require("../video/videoService");

exports.register = async (req, res) => {
  const { username, email, password, fullName } = req.body;
  await userService.registerUser(username, email, password, fullName);
  req.flash("success", "Conta criada com sucesso! Faça seu login.");
  res.redirect("/login");
};

exports.login = async (req, res) => {
  const { login, password } = req.body;
  const user = await userService.loginUser(login, password);
  const userData = await userService.getUserProfile(user.id);
  req.session.user = userData;
  req.flash("success", `Bem-vindo de volta, ${userData.username}!`);
  res.redirect("/feed");
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
};

exports.updateProfile = async (req, res) => {
  const { fullName, bio } = req.body;
  const userId = req.session.user.id;
  const newProfilePictureFilename = req.file ? req.file.filename : null;
  const updatedUser = await userService.updateUserProfile(
    userId,
    fullName,
    bio,
    newProfilePictureFilename,
  );
  req.session.user = updatedUser;
  req.flash("success", "Perfil atualizado com sucesso!");
  res.redirect("/profile/edit");
};

exports.renderPublicProfile = async (req, res) => {
  const username = req.params.username;
  const user = await userService.getPublicProfile(username);
  const isOwner = req.session.user && req.session.user.id === user.id;
  let isFollowing = false;
  if (!isOwner && req.session.user) {
    isFollowing = await userService.getFollowStatusForUser(req.session.user.id, user.id);
  }
  res.render("profile", {
    title: `@${user.username} | Shortz-App`,
    profileUser: user,
    isOwner,
    isFollowing,
  });
};

exports.renderRegisterForm = (req, res) => {
  res.render("register", { title: "Criar Conta" });
};

exports.renderLoginForm = (req, res) => {
  res.render("login", { title: "Entrar" });
};

exports.renderFeed = async (req, res) => {
  const currentUserId = req.session.user ? req.session.user.id : null;
  const { videos, isPrioritized } = await videoService.getFeedVideos(currentUserId);
  const feedTitle = isPrioritized ? "Feed Priorizado" : "Feed Global";
  res.render("feed", { title: "Feed | Shortz-App", videos, feedTitle });
};

exports.renderEditProfile = async (req, res) => {
  res.render("edit-profile", { title: "Editar Perfil | Shortz-App" });
};
