const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productname: { type: String, required: true },
  price: { type: Number, required: true },
  color:String,   
  size:String,
  image: {
    data: Buffer,
    contentType: String,
  },
});

module.exports = mongoose.model("Product", productSchema);