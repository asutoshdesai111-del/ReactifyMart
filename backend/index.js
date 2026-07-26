require('dotenv').config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const port = process.env.PORT || 3000;

// Connect Database
connectDB();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));
app.use(express.json()); 

// Routes
app.use('/api/products', require('./routes/product-route'));
app.use('/api/categories', require('./routes/category-route'));
app.use('/api/brands', require('./routes/brand-route'));
app.use('/api/login', require('./routes/login-route'));
app.use('/api/signup', require('./routes/signup-route'));
app.use('/api/create-order', require('./routes/create-order'));
// Start server (skip when imported as a serverless function, e.g. on Vercel)
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server started on port ${port}`);
  });
}

module.exports = app;
