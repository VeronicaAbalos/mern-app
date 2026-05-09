const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.once("open", () => {
  console.log("MongoDB connected successfully");
});

const itemsRouter = require("./routes/items");
app.use("/items", itemsRouter);

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});