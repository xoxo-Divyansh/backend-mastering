sabse pehle humko kuch alag-alag chije seekhni hai !
i) cookie Kyse set karte hai !
ii) bcrypt kyse use karte hai for password encryption and decrypting !
ii)jwt kya hai and jwt me data kyse store hota or bahar kyse nikaalte hai ! 

<cookies (i) cookie Kyse set karte hai !>
const express = require('express');
const app = express();
const cookieParser = require('cookie-parser'); //req cookie-parser



app.use(cookieParser());  //pass cookie-parser as a middleware

app.get('/', (req,res)=>{
    res.cookie('cookie','parleG');  //set cookie to route using {res}
    res.send('done');
});

app.get('/read', (req,res)=>{
    console.log(req.cookies);  //getting cookie at route using {req}
    res.send('/read page');
});




app.listen(5000, () => console.log('Server listen on port 5000'));


mypassword => $2b$10$voLCFW/kbPfhGChcBqKiX.npfORbVtl.dC5uVFCwv4tICOOHyZ6SW
______________________________________________________________________________________________________________
\\bcrypt.compare is use to compare password with salt\\
bcrypt.compare('mypassword', '$2b$10$voLCFW/kbPfhGChcBqKiX.npfORbVtl.dC5uVFCwv4tICOOHyZ6SW', function (err, result) {
        console.log(result);
}); 




// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InhveG9AZXhhbXBsZS5jb20iLCJpYXQiOjE3NDc2NjE0ODR9.0Mmne34mdesnUAi9vV2U0CuMfyZCIX-nPu6Cl0WjdBk



{*IMPORTANT*} => LEARN ABOUT AUTH-hadder
