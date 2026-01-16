const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  id: Number,
  title: String,
  description: String,
  discount: Number,
  offers: Object,
  category: String,
  rating: Number,
  price: Number,
  prodata: Object,
  sellerInfo: Object
});

module.exports = mongoose.model("product", productSchema);
