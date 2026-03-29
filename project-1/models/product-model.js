const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
image: String,
name: String,
price: Number,
discount: {
    type: Number,
    default: 0
},
bgcolor:{
    type:  String,
    default: 0
},
pandecolor: String,
textcolor: String,
description: String,
});

module.exports = mongoose.model('product',productSchema);