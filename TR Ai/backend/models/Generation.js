const mongoose = require("mongoose");

const GenerationSchema = new mongoose.Schema({
  userId: String,
  prompt: String,
  type: String,
  url: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Generation", GenerationSchema);
