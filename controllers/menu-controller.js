const Menu = require("../models/menu-model");
const slugify = require("slugify");
const fs = require("fs");

const createMenuItem = async (req, res, next) => {
  try {
    const {
      name,
      slug,
      description,
      price,
      rating,
      quantity,
      shipping,
      category,
    } = req.fields;
    const { image } = req.files;

    //? validation
    switch (true) {
      case !name:
        return res.status(500).json({ message: "Name is required" });
      case !description:
        return res.status(500).json({ message: "Description is required" });
      case !price:
        return res.status(500).json({ message: "Price is required" });
      case !category:
        return res.status(500).json({ message: "Category is required" });
      case !rating:
        return res.status(500).json({ message: "Rating is required" });
      case !quantity:
        return res.status(500).json({ message: "Quantity is required" });
      // case image && image.size > 1000000:
      //   return res.status(500).json({
      //     message: "Image is required and Image should be less than 1mb ",
      //   });
    }
    const items = new Menu({ ...req.fields, slug: slugify(name) });
    if (image) {
      items.image.data = fs.readFileSync(image.path);
      items.image.contentType = image.type;
    }
    await items.save();
    res.status(201).json({ message: "Menu item created successfully", items });
  } catch (error) {
    next(error);
  }
};

const getMenuItem = async (req, res, next) => {
  try {
    const items = await Menu.find({})
      .select("-image")
      .limit(12)
      .sort({ createdAt: -1 })
      .populate("category");
    res
      .status(200)
      .json({ countTotal: items.length, message: "Get all menu items", items });
  } catch (error) {
    next(error);
  }
};

const getSingleMenuItem = async (req, res, next) => {
  try {
    const items = await Menu.find({ slug: req.params.slug })
      .populate("category")
      .select("-image");
    res.status(200).json({ message: "Get single menu item", items });
  } catch (error) {
    next(error);
  }
};

const getMenuImage = async (req, res, next) => {
  try {
    const items = await Menu.findById(req.params.pid).select("image");
    if (items.image.data) {
      res.set("Content-Type", items.image.contentType);
      return res.status(200).json(items.image.data);
    }
  } catch (error) {
    next(error);
  }
};

const deleteMenuItem = async (req, res, next) => {
  try {
    await Menu.findByIdAndDelete(req.params.pid).select("-image");
    res.status(200).json({ message: "Menu item deleted successfully!" });
  } catch (error) {
    next(error);
  }
};

const updateMenuItem = async (req, res, next) => {
  try {
    const {
      name,
      slug,
      description,
      price,
      rating,
      quantity,
      shipping,
      category,
    } = req.fields;
    const { image } = req.files;

    //? validation
    switch (true) {
      case !name:
        return res.status(500).json({ message: "Name is required" });
      case !description:
        return res.status(500).json({ message: "Description is required" });
      case !price:
        return res.status(500).json({ message: "Price is required" });
      case !category:
        return res.status(500).json({ message: "Category is required" });
      case !rating:
        return res.status(500).json({ message: "Rating is required" });
      case !quantity:
        return res.status(500).json({ message: "Quantity is required" });
      // case image && image.size > 1000000:
      //   return res.status(500).json({
      //     message: "Image is required and Image should be less than 1mb ",
      //   });
    }
    const items = await Menu.findByIdAndUpdate(
      req.params.pid,
      { ...req.fields, slug: slugify(name) },
      { new: true }
    );
    if (image) {
      items.image.data = fs.readFileSync(image.path);
      items.image.contentType = image.type;
    }
    await items.save();
    res.status(201).json({ message: "Menu item updated successfully", items });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMenuItem,
  getMenuItem,
  getSingleMenuItem,
  getMenuImage,
  deleteMenuItem,
  updateMenuItem,
};
