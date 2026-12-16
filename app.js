const express = require("express");
const app = express();
const userRoutes = require("./routes/users");
const webRoutes = require("./routes/web");

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use("/users", userRoutes);
app.use("/", webRoutes); // /auth/login dan /auth/:id

module.exports = app;
