const pool = require("../database/db");

const getAll = async (req, res) => {
  try {
    const [result] = await pool.query("SELECT * FROM account");
    res.json({ message: "User berhasil diambil", data: result });
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil user", serverError: err });
  }
};

const getOne = async (req, res) => {
  const id = req.params.id;
  try {
    const [result] = await pool.query("SELECT * FROM account WHERE id = ?", [
      id,
    ]);
    if (result.length === 0) {
      return res.json({ message: "Data tidak ditemukan" });
    }
    res.json({ message: "User berhasil diambil", data: result[0] });
  } catch (err) {
    res.status(500).json({ message: "Gagal mengambil user", serverError: err });
  }
};

const create = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO account (name, email, pass) VALUES (?, ?, ?)",
      [username, email, password],
    );
    res.json({ message: "User berhasil dibuat" });
  } catch (err) {
    res.status(500).json({ message: "Gagal membuat user", serverError: err });
  }
};

const update = async (req, res) => {
  const id = req.params.id;
  const user = req.body;
  try {
    const [result] = await pool.query("UPDATE account SET ? WHERE id = ?", [
      user,
      id,
    ]);
    res.json({ message: "User berhasil diperbarui", data: result });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal memperbarui user", serverError: err });
  }
};

const remove = async (req, res) => {
  const id = req.params.id;
  try {
    const [result] = await pool.query("DELETE FROM account WHERE id = ?", [id]);
    res.json({ message: "User berhasil dihapus", data: result });
  } catch (err) {
    res.status(500).json({ message: "Gagal menghapus user", serverError: err });
  }
};

module.exports = {
  getAll,
  getOne,
  create,
  update,
  remove,
};
