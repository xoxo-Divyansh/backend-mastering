const mongoose = require('mongoose');
const connetToDb = () =>{
    mongoose 
    .connect()
    .then(result)
    console.log('connected')
} 
