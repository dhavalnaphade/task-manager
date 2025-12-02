const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
} = require("../controllers/userController");
const { auth } = require("../middleware/auth"); // Authentication middleware

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", auth, getUserProfile); // Protected route

module.exports = router;
