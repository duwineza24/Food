const { get } = require("mongoose");
const Comment = require("../models/comment");

const createComment = async (req, res) => {
  try {
    const { comment } = req.body;
    const comm = new Comment({ comment });
    await comm.save();
    res.status(201).json({
      message: "comment created!!",
      data: comm,
      success: true,
    });
  } catch (e) {
    res.status(500).json({
      message: "Error",
      e: e.message,
    });
  }
};
const getComment = async (req, res) => {
  try {
    const comm = await Comment.find();
    res.status(200).json({
      data: comm,
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
      e: e.message,
    });
  }
};
const deleteComment = async (req, res) => {
  try {
    const comm = await Comment.findByIdAndDelete(req.params.id);
    res.status(200).json({
      message: "comment deleted successfully!!",
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
      e: e.message,
    });
  }
};

module.exports = { createComment, getComment, deleteComment };
