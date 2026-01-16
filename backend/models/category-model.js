const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  id: Number,
  name: String,
  img: String,
}, { collection: 'category' });

module.exports = mongoose.model("category", categorySchema);
