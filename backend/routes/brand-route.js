const express = require('express');
const router = express.Router();
const Brand = require('../models/brands-model');

router.get('/', async (req, res) => {
  try {
    const allBrands = await Brand.find();
    console.log("brands :",allBrands)
    res.json(allBrands);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

module.exports = router;
