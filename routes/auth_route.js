const express = require("express");
const routes = express.Router();
const { login } = require("../controller/auth");
const userController = require("../controller/userControllers");
const { authToken } = require("../middleware/auth");

routes.post("/login", login);
routes.get("/:id", authToken, userController.getOne);

module.exports = routes;
