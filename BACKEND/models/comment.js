// models/comment.js
const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  comment: {
    type: String,
    required: true,
  },
  food: {
    type: mongoose.Schema.Types.ObjectId, // reference to Food
    ref: "Food",
    required: true,
  },
});

module.exports = mongoose.model("Comment", commentSchema);
