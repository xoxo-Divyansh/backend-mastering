const mongoose = require('mongoose');

// mongoose.connect("mongodb://127.0.0.1:27017/testingDatabase")

const postSchema = mongoose.Schema({
    
    postdata : {
        type: String
    },
     date : {
        type: Date,
        default: Date.now
    },
    user : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }
   
});

module.exports = mongoose.model('post', postSchema);