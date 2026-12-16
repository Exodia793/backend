const express = require("express");
const bodyParser = require("body-parser");
const webRoutes = require("./routes/web");
const userModel = require("./models/user_model");

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use("/web", webRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the API");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
