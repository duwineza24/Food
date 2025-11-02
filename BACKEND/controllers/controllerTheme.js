const Theme = require("../models/theme");

const getTheme = async (req, res) => {
  try {
    const theme = await Theme.findOne();
    res.status(200).json({ theme: theme ? theme.theme : "light" });
  } catch (e) {
    res.status(500).json({ message: "Error", error: e.message });
  }
};

const setTheme = async (req, res) => {
  try {
    const { theme } = req.body;
    let themeDoc = await Theme.findOne();
    if (themeDoc) {
      themeDoc.theme = theme;
      await themeDoc.save();
    } else {
      themeDoc = new Theme({ theme });
      await themeDoc.save();
    }
    res.status(200).json({ message: "Theme updated successfully" });
  } catch (e) {
    res.status(500).json({ message: "Error", error: e.message });
  }
};

module.exports = { getTheme, setTheme };
