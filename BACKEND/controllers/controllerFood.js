const { get } = require("mongoose");
const Food = require("../models/food");

const createFood = async (req, res) => {
  try {
    const { name, image, price, description } = req.body;
    const food = new Food({ name, image, price, description });
    await food.save();
    res.status(201).json({
      message: "food created!!",
      data: food,
      success: true,
    });
  } catch (e) {
    res.status(500).json({
      message: "Error",
      e: e.message,
    });
  }
};
const getFood = async (req, res) => {
  try {
    const food = await Food.find();
    res.status(200).json({
      data: food,
      success: true,
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
      e: e.message,
    });
  }
};
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    res.status(200).json({
      message: "Food deleted successfully!!",
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
      e: e.message,
    });
  }
};
const updateFood = async (req, res) => {
  const { name, image, price, description } = req.body;
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      { name, image, price, description },
      { new: true }
    );
    res.status(201).json({
      message: "food updated successfully",
    });
  } catch (e) {
    res.status(404).json({
      message: "Error",
      e: e.message,
    });
  }
};
module.exports = { createFood, getFood, deleteFood, updateFood };
