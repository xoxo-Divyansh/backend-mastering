const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/miniproject1')

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: true // This field is required
    },
    name: {
        type: String,
        required: true // This field is required
    },
    age: {
        type: Number,
        required: true // This field is required
    },
    email: {
        type: String,
        required: true  // This field is required
    },
    password: {
        type: String,
        required: true // This field is required
    },
    posts: [{
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'post'    
    }]
    
})

 module.exports = mongoose.model('user', userSchema);
