const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    ordName: String,
    ordAddress: String,
    ordCity: String,
    ordPostalCode: String,
    country: String,
    prPrice: Number,
    tranID: Number
});

module.exports = mongoose.model("order", orderSchema);
