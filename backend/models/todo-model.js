const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  title: String,
  content: String,
  created_at: Date,
  modified_at: Date,
});

module.exports = mongoose.model("todoS", todoSchema);
