const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();

const routes = require("./routes/router");

app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URL)
  .then(console.log("Connected to mongoDB"))
  .catch((err) => console.log(`Not connected to MongoDB: ${err}`));

app.use("/", routes);

app.listen(3000, () => {
  console.log("Listening on port: 3000");
});
