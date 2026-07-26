const express = require('express');
const router = express.Router();
const Product = require('../models/product-model');

router.get('/', async (req, res) => {
  try {
    const allProducts = await Product.find();
    console.log("Products :",allProducts)
    res.json(allProducts);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Add other product-related routes here

module.exports = router;
