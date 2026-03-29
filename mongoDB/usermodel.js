const mongoose = require('mongoose'); //requiring mongoose

mongoose.connect(`mongodb://127.0.0.1:27017/mongopractice`); //mongoDB port Address.


const userSchema = new mongoose.Schema({            //creating mongoose Schema and store it in a [userSchema].
    name: String,                                   //Defining fields~'properties-Type' of an userSchema.
    username: String,                                   //Defining fields~'properties-Type' of an userSchema.
    email: String,                                     //Defining fields~'properties-Type' of an userSchema.
    age: Number
})

module.exports = mongoose.model('user', userSchema); //expore module for use it in app.js file.




