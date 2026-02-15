const Category = require("../models/category-model");
const slugify = require("slugify");

const createCategory = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(404).json({ message: "Name is required" });
    }

    const existCategory = await Category.findOne({ name });
    if (existCategory) {
      return res.status(200).json({ message: "Category already exist" });
    }

    const category = await new Category({ name, slug: slugify(name) }).save();
    res
      .status(201)
      .json({ message: "Category created successfully!", category });
  } catch (error) {
    next(error);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const category = await Category.findByIdAndUpdate(
      id,
      { name, slug: slugify(name) },
      { new: true }
    );
    res
      .status(200)
      .json({ message: "Category updated successfully!", category });
  } catch (error) {
    next(error);
  }
};

const getCategory = async (req, res) => {
  try {
    const category = await Category.find({});
    res.status(200).json({ message: "Get all category", category });
  } catch (error) {
    next(error);
  }
};

const getSingleCategory = async (req, res) => {
  try {
    const category = await Category.find({ slug: req.params.slug });
    res.status(200).json({ message: "Get single category", category });
  } catch (error) {
    next(error);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Category.findByIdAndDelete(id);
    res.status(200).json({ message: "Category deleted successfully!" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCategory,
  updateCategory,
  getCategory,
  getSingleCategory,
  deleteCategory,
};
