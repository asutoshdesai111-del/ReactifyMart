const express = require('express');
const router = express.Router();
const Category = require('../models/category-model');

router.get('/', async (req, res) => {
  try {
    const allCategories = await Category.find();
    console.log("category :",allCategories)
    res.json(allCategories);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

module.exports = router;
