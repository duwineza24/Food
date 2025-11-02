const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
const PORT = 5000;
app.use(express.json());
const foodRouter = require("./routes/foodRouter");
const commentRouter = require("./routes/commentRouter");
const UserRouter = require("./routes/userRouter");
const themeRouter = require("./routes/themeRoutes");
require("dotenv").config();
app.use("/api/food", foodRouter);
app.use("/api/comment", commentRouter);
app.use("/api/user", UserRouter);
app.use("/api/theme", themeRouter);

mongoose
  .connect("mongodb://localhost:27017/FOOD")
  .then(() => {
    console.log("Mongodb connected");
    app.listen(PORT, () => {
      console.log("Server is running", PORT);
    });
  })
  .catch((e) => console.log("Error", e));
