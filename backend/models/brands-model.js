const mongoose = require("mongoose");

const brandSchema = new mongoose.Schema({
    id:Number,
    brandImg:String,
    name:String
})

module.exports = mongoose.model("brand",brandSchema);