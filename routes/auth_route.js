const express = require("express");
const routes = express.Router();
const { login } = require("../controller/auth");
const userModel = require("../models/user_model");
const { authToken } = require("../middleware/auth");

routes.post("/login", login);
routes.get("/:id", authToken, userModel.getUserById);

module.exports = routes;
