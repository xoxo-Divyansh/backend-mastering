const express = require('express');
const app = express();
const bcrypt = require('bcrypt'); // USED FOR INCRIPTION/DECRIPTION
const jwt = require('jsonwebtoken'); 
const cookieParser = require('cookie-parser'); // for set COOKIE 


app.use(cookieParser());

//HOW TO SET COOKIE AND READ 

// app.get('/', (req,res)=>{
//     res.cookie('cookie','Jumanji');  //set cookie to route using {res}
//     res.send('done');
// });

// app.get('/catchCookie', (req,res)=>{
//     console.log(req.cookies);  //getting cookie at route using {req}
//     res.send('/catch cookie jumanji');
// });

// To HASH a passowrd: 🌐🔎npm.bcrypt
// bcrypt.genSalt(10, (err, salt)=> { 
//     bcrypt.hash('mypassword',salt, (err, xoxo) =>{
//         // Store hash in your password DB
//     })
// })

// Password Encryption
app.get('/',(req,res)=>{
    bcrypt.genSalt(10, (err, salt)=> { 
        // console.log(genSalt);
        bcrypt.hash('12345678',salt, (err, hash) =>{
        // console.log(genSalt);
        console.log(hash);
        
        
        // Store hash in your password DB
    })
})
})

// app.get('/', (req, res) => {
//     let token = jwt.sign({email: "xoxo@example.com"}, 'secret');
//     res.cookie('token',token);
//     res.send('done')
// });

// app.get('/read', (req, res) => {
//     console.log(req.cookies.token)
//    let data = jwt.verify(req.cookies.token, "secret")
//     console.log(data);
//     res.send('/read page');
// });

app.listen(5000, () => console.log('Server listen on port 5000'));


