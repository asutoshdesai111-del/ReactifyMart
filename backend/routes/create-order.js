const express = require('express');
const Order = require('../models/order-model');
const router = express.Router();

router.post('/', async (req, res) => { // Note the change here; it should match the mounted path in index.js
    try {
        // Assuming you have validated and sanitized req.body as needed
        const randomTransactionId = generate12DigitRandomId();
        const orderData = {
            ordName: req.body.ordName,
            ordAddress: req.body.ordAddress,
            ordCity: req.body.ordCity,
            ordPostalCode: req.body.ordPostalCode, // Make sure this is structured correctly for your schema
            country: req.body.country,
            prPrice: req.body.prPrice,
            tranID: randomTransactionId
        };

        function generate12DigitRandomId() {
          let result = '';
          for (let i = 0; i < 12; i++) {
            result += Math.floor(Math.random() * 10); // Generates a random digit, 0 through 9
          }
          return result;
        }
        
       
      
        const order = new Order(orderData);    
        await order.save();

        // It's a good practice to set the success status before sending the data
        res.status(200).json({ message: "Order added to delivery queue", order: order });
    } catch (error) {
        console.log(error);
        // Send a single error response
        res.status(500).json({ message: "Error adding order to delivery", error: error.message });
    }
});

module.exports = router;
