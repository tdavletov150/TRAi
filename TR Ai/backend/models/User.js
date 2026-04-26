const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
  credits: { type: Number, default: 10 }
});

module.exports = mongoose.model("User", UserSchema);
