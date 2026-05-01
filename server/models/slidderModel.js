const mongoose = require("mongoose");

const slidderSchema = new mongoose.Schema({

  images: [{
    homeImage: {
      type: String,
      required: true
    }
  }],
  heading:{
    type: String,
    trim: true
  },
  subHeading:{
    type: String,
    trim: true
  }
}, { timeStamps: true });



const Slidder = mongoose.model("Slidder", slidderSchema);

module.exports = Slidder;