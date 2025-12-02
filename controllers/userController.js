const User = require("../models/user");
const jwt = require("jsonwebtoken");

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findByCredentials(email, password);
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    //generate token
    const token = jwt.sign(
      { id: user._id, email: user.email }, // payload
      process.env.JWT_SECRET, // secret key
      { expiresIn: process.env.JWT_EXPIRE } // token expiry time
    );

    res
      .status(200)
      .json({ message: "Login successful", token: token, user: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const registerUser = async (req, res) => {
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
      .status(200)
      .json({ message: "Login successful", token: token, user: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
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
    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  loginUser,
  registerUser,
  getUserProfile,
};
