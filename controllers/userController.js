const User = require("../models/userModel");
const http = require("../utils/httpStatusCodes");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findByCredentials(email, password);
    if (!user) {
      return res
        .status(http.status.UNAUTHORIZED)
        .json({ message: "Invalid email or password" });
    }

    //generate token
    const token = jwt.sign(
      { id: user._id, email: user.email }, // payload
      process.env.JWT_SECRET, // secret key
      { expiresIn: process.env.JWT_EXPIRE } // token expiry time
    );

    res
      .status(http.status.OK)
      .json({ message: "Login successful", token: token, user: user });
  } catch (error) {
    res
      .status(http.status.INTERNAL_SERVER_ERROR)
      .json({ message: error.message });
  }
};

const register = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    //generate token
    const token = jwt.sign(
      { id: user._id, email: user.email }, // payload
      process.env.JWT_SECRET, // secret key
      { expiresIn: process.env.JWT_EXPIRE } // token expiry time
    );

    res
      .status(http.status.OK)
      .json({ message: "Login successful", token: token, user: user });
  } catch (error) {
    res
      .status(http.status.INTERNAL_SERVER_ERROR)
      .json({ message: error.message });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id; // Assuming user ID is stored in req.user by authentication middleware
    const user = await user.findById(userId).select("-password"); // Exclude password field
    if (!user) {
      return res
        .status(http.status.NOT_FOUND)
        .json({ message: "User not found" });
    }
    res.status(http.status.OK).json({ user });
  } catch (error) {
    res
      .status(http.status.INTERNAL_SERVER_ERROR)
      .json({ message: error.message });
  }
};

module.exports = {
  login,
  register,
  getUserProfile,
};
