require("dotenv").config();
const express = require("express");
const db = require("./db");

const Pizza = require("./models/pizzaModel");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server Working");
});

app.get("/getpizzas", async (req, res) => {
  try {
    const pizzas = await Pizza.find();
    res.send(pizzas);
  } catch (err) {
    console.log(err);
  }
});

const port = process.env.PORT || 8000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
