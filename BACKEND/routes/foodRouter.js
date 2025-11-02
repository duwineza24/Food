const express = require("express");
const router = express.Router();
const {
  createFood,
  getFood,
  deleteFood,
  updateFood,
} = require("../controllers/controllerFood");

router.post("/", createFood);
router.get("/", getFood);
router.delete("/:id", deleteFood);
router.put("/:id", updateFood);

module.exports = router;
