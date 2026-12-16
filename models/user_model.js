const pool = require("../database/db");

const getAllUsers = async () => {
  const [result] = await pool.query("SELECT * FROM account");
  return result;
};

const getUserById = async (id) => {
  try {
    const [result] = await pool.query("SELECT * FROM account WHERE id = ?", [
      id,
    ]);
    return result;
  } catch (error) {
    throw error;
  }
};

const getUserByEmail = async (email) => {
  const [result] = await pool.query("SELECT * FROM account WHERE email = ?", [
    email,
  ]);
  return result;
};

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
};
