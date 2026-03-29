const mongoose = require('mongoose');
const config = require('config');

// debugegr will log messages to the console when the application is running in development mode
const dbgr = require('debug')('development:mongoose');

mongoose
.connect(`${config.get('MONGODB_URI')}/scatch`)
.then(function () {
    dbgr("connected to MongoDB successfully");
})
.catch( function (err) {
    dbgr(err)
});

module.exports = mongoose.connection;
 