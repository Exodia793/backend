const pool = require("../database/db");

const getAll = (req, res) => {
  pool.query("SELECT * FROM account", (err, result) => {
    if (err) {
      res
        .status(500)
        .json({ message: "Gagal mengambil user", serverError: err });
    } else {
      res.json({ message: "User berhasil diambil", data: result });
    }
  });
};

const getOne = (req, res) => {
  const id = req.params.id;
  pool.query("SELECT * FROM account WHERE id = ?", [id], (err, result) => {
    if (err) {
      res
        .status(500)
        .json({ message: "Gagal mengambil user", serverError: err });
    } else {
      res.json({ message: "User berhasil diambil", data: result[0] });
    }
  });
};

const create = (req, res) => {
  const { username, email, password } = req.body;
  pool.query(
    "INSERT INTO account (name, email, pass) VALUES (?, ?, ?)",
    [username, email, password],
    (err, result) => {
      if (err) {
        res
          .status(500)
          .json({ message: "Gagal membuat user", serverError: err });
      } else {
        res.json({ message: "User berhasil dibuat", data: result });
      }
    },
  );
};

const update = (req, res) => {
  const id = req.params.id;
  const user = req.body;
  const query = "UPDATE account SET ? WHERE id = ?";
  pool.query(query, [user, id], (err, result) => {
    if (err) {
      res
        .status(500)
        .json({ message: "Gagal memperbarui user", serverError: err });
    } else {
      res.json({ message: "User berhasil diperbarui", data: result });
    }
  });
};

const remove = (req, res) => {
  const id = req.params.id;
  pool.query("DELETE FROM account WHERE id = ?", [id], (err, result) => {
    if (err) {
      res
        .status(500)
        .json({ message: "Gagal menghapus user", serverError: err });
    } else {
      res.json({ message: "User berhasil dihapus", data: result });
    }
  });
};

module.exports = {
  getAll,
  getOne,
  create,
  update,
  remove,
};
