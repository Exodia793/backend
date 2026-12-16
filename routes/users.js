const express = require("express");
const route = express.Router();

const userController = require("../controller/userControllers");

route.get("/", userController.getAll);
route.get("/:id", userController.getOne);
route.post("/regis", userController.create);
route.put("/update/:id", userController.update);
route.delete("/remove/:id", userController.remove);

module.exports = route;
