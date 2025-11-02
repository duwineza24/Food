const mongoose = require("mongoose");

const themeSchema = new mongoose.Schema({
  theme: {
    type: String,
    enum: ["light", "dark"],
    default: "light",
  },
});
module.exports = mongoose.model("Theme", themeSchema);
