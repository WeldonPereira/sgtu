const express = require("express");
const router = express.Router();
const {
  register,
  login,
  getMe,
  createAdmin,
} = require("../controllers/authController");
const { authMiddleware } = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, getMe);
router.post("/create-admin", createAdmin);

module.exports = router;
