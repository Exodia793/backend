const userModel = require("../models/user_model");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {
  try {
    const { id } = req.body;

    const result = await userModel.getUserById(id);
    if (result.length === 0) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    // Generate JWT token
    const token = jwt.sign({ id: result[0].id }, "your_secret_key", {
      expiresIn: "1h",
    });
    res.json({
      message: "Login successful",
      id: result[0].id,
      token: token,
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  login,
};
