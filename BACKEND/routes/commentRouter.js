const express = require("express");
const router = express.Router();
const {
  createComment,
  getComment,
  deleteComment,
} = require("../controllers/controllerComment");
router.post("/", createComment);
router.get("/", getComment);
router.delete("/", deleteComment);

module.exports = router;
