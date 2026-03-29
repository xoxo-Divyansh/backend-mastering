const mongoose = require('mongoose');

// Define the schema for a post:
const postSchema = mongoose.Schema({
    // Reference to the user who created the post:
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    // Content of the post:
    content:  String,
        // Reference to the user who liked the post (this should probably be an array for multiple likes)
        likes:[
            {type: mongoose.Schema.Types.ObjectId, ref: 'user' }
               // This is the model that reference points to 
        ],
    // Date when the post was created
    date: {
        type: Date,
        default: Date.now
    }

});// Automatically add createdAt and updatedAt timestamps

module.exports = mongoose.model('post', postSchema)










//     Add a method to get the createdAt timestamp in milliseconds
//     postSchema.methods.getCreatedAtTimestamp = function() {
//         // Check if createdAt exists and return its timestamp
//     return this.createdAt ? this.createdAt.getTime() : null;

