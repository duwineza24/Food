const express = require("express");
const { getTheme, setTheme } = require("../controllers/controllerTheme");

const router = express.Router();
router.get("/", getTheme);
router.post("/", setTheme);
module.exports = router;
