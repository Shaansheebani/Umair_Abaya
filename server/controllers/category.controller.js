// const Category = require('../models/category.model');
// // Get all Categorys
// const getAllCategorys = async (req, res) => {
//     try {
//         const Categorys = await Category.find();
//         res.status(200).json(Categorys);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // Get a single Category by ID
// const getCategoryById = async (req, res) => {
//     try {
//         const Category = await Category.findById(req.params.id);
//         if (!Category) {
//             return res.status(404).json({ message: 'Category not found' });
//         }
//         res.status(200).json(Category);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // Create a new Category
// const createCategory = async (req, res) => {
//     try {
//         const { name } = req.body;
//         const newCategory = new Category({ name });
//         await newCategory.save();
//         res.status(201).json(newCategory);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// // Update a Category
// const updateCategory = async (req, res) => {
//     try {
//         const { name } = req.body;
//         const updatedCategory = await Category.findByIdAndUpdate(
//             req.params.id,
//             { name },
//             { new: true }
//         );
//         if (!updatedCategory) {
//             return res.status(404).json({ message: 'Category not found' });
//         }
//         const Categorys = await Category.find();
//         res.status(200).json({ message: 'Category deleted successfully', data: Categorys });
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // Delete a Category
// const deleteCategory = async (req, res) => {
//     try {
//         const deletedCategory = await Category.findByIdAndDelete(req.params.id);
//         if (!deletedCategory) {
//             return res.status(404).json({ message: 'Category not found' });
//         }
//         const Categorys = await Category.find();
//         res.status(200).json({ message: 'Category deleted successfully', data: Categorys });
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };




// module.exports = { getAllCategorys, getCategoryById, createCategory, updateCategory, deleteCategory };

const Category = require("../models/category.model");
const imagekit = require("../config/imageKit");

// GET ALL
const getAllCategorys = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.status(200).json(categories);
  } catch (error) {
    console.error("GET CATEGORY ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// CREATE
const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    let image = "";

    if (req.files && req.files.image) {
      const upload = await imagekit.upload({
        file: req.files.image.data,
        fileName: req.files.image.name,
        folder: "categories",
      });
      image = upload.url;
    }

    const category = await Category.create({ name, image });
    res.status(201).json(category);
  } catch (error) {
    console.error("CREATE CATEGORY ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    if (name) category.name = name;

    if (req.files && req.files.image) {
      const upload = await imagekit.upload({
        file: req.files.image.data,
        fileName: req.files.image.name,
        folder: "categories",
      });
      category.image = upload.url;
    }

    await category.save();
    res.status(200).json(category);
  } catch (error) {
    console.error("UPDATE CATEGORY ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// DELETE
const deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true });
  } catch (error) {
    console.error("DELETE CATEGORY ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllCategorys,
  createCategory,
  updateCategory,
  deleteCategory,
};
