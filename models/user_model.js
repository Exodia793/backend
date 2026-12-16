const pool = require("../database/db");

const getAllUsers = async () => {
  const [result] = await pool.query("SELECT * FROM users");
  return result;
};

const getUserById = async (id) => {
  try {
    const [result] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
    return result;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getAllUsers,
  getUserById,
};
