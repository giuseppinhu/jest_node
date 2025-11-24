const express = require("express");
const app = express();
const mongoose = require("mongoose");
const user = require("../models/User");

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/shareimages")
  .then(() => {
    // console.log("Conectado com o banco.");
  })
  .catch((error) => {
    console.log(error);
  });

const User = mongoose.model("User", user);

app.get("/", (req, res) => {
  res.json({});
});

app.post("/user", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.json({ email });
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
});

module.exports = app;
