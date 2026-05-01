// const mongoose = require('mongoose'); // Erase if already required

// // Declare the Schema of the Mongo model
// var categorySchema = new mongoose.Schema({
//     name: String
// });

// //Export the model
// module.exports = mongoose.model('Category', categorySchema);

// models/category.model.js

const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    image: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Category", categorySchema);





