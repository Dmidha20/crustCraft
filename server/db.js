const mongoose = require("mongoose");
const mongoURL = process.env.MONGO_URI;
console.log(process.env.MONGO_URI);

mongoose.connect(mongoURL);

var db = mongoose.connection;

db.on("connected", () => {
  console.log("db connected successfully");
});

db.on("error", (err) => {
  console.error("MongoDB Connection Failed:", err);
});

module.exports = mongoose;
