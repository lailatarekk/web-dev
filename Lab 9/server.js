const express = require("express");
const mongoose = require("mongoose");
const postRoutes = require("./routes");

const app = express();
app.use(express.json());

const mongoUri =
  "mongodb+srv://lailatarekanwar_db_user:Lab9Pass123@cluster0.tz9s3dv.mongodb.net/lab9_db?retryWrites=true&w=majority";

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });

app.use("/posts", postRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});