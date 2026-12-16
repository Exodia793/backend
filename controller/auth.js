const userModel = require("../models/user_model");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email dan password wajib diisi" });
    }

    const result = await userModel.getUserByEmail(email);
    if (result.length === 0 || result[0].pass !== password) {
      return res.status(401).json({ message: "Email atau password salah" });
    }

    const token = jwt.sign({ id: result[0].id }, "your_secret_key", {
      expiresIn: "1h",
    });

    const decoded = jwt.decode(token);
    const waktuExpired = (decoded.exp - decoded.iat) / 3600;

    res.json({
      message: "Login successful",
      id: result[0].id,
      token,
      session: `${waktuExpired} jam`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  login,
};
