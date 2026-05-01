// const express = require('express');
// const { getAllCategorys,
//  getCategoryById,
//  createCategory,
//  updateCategory,
//  deleteCategory } = require('../controllers/category.controller');

// const router = express.Router();

// router.get('/', getAllCategorys);
// router.get('/:id', getCategoryById);
// router.post('/', createCategory);
// router.put('/:id', updateCategory);
// router.delete('/:id', deleteCategory);

// module.exports = router;


const express = require("express");
const router = express.Router();

const {
  getAllCategorys,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");

router.get("/", getAllCategorys);
router.post("/", createCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

module.exports = router;


