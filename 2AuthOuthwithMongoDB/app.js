const express = require('express'); // npm i express
const app =  express(); 
const userModel = require('./models/user'); 
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken') //npm i {jwt}

const cookieParser = require('cookie-parser');
const path = require('path'); 



app.set('view engine', 'ejs') //npm i ejs
app.use(express.json()); 
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser())

// index page
app.get('/', (req,res)=>{
    res.render('index');
});

// login page and render
app.get('/login', (req,res)=>{
    res.render('login')
});

app.get('/profile', isLogedIn, (req,res)=>{

    // if (!req.user) return res.status(500).send('Unauthorized access. Please log in.');
    // else
     res.render('profile')
});


app.post('/register',async(req,res)=>{
    let {name, username, email, password, age} = req.body;  
    // console.log(password);// original password
    let user = await userModel.findOne({email}); // check if user already exists
    if (user) return res.status(500).send("user already exists");

    bcrypt.genSalt(10, (error, salt) => {             // console.log(salt); salt
        bcrypt.hash(password, salt, async (err, hash )=> { // console.log(hash);  // mix salt with passwoed = hash
            let user = await userModel.create({  
                name,
                username,
                email,
                password: hash,
                age
            });

            let token = jwt.sign({email, userid: user._id}, 'secretkey' ); // create token //{expiresIn: '1h'}
            res.cookie("token",token)
            res.send('user register successfully');        
        });
        
    });
    
});


// login user and verify password
app.post('/login', async (req, res) => {
    let { email, password } = req.body;

    let user = await userModel.findOne({ email });
    if (!user) return res.status(400).send('Invalid email or password.');

    // Compare the provided password with the hashed password in the database
    bcrypt.compare(password, user.password, (err, result) => {
        if (result){
            let token = jwt.sign({email, userid: user._id}, 'secretkey', ); // create token //{expiresIn: '1h'}
            res.cookie("token",token)
            return res.status(200).send('User logged in successfully'); // isko last mein rakhna 
            } 
            return res.redirect('/login');
    });
        let token = jwt.sign({ email, userid: user._id }, 'secretkey');
        res.cookie("token", token);
        res.send('User logged in successfully');
    });

// protected route and verify token
app.get('/logout', (req,res)=>{
    res.cookie("token","");
    res.redirect('/');
})

function isLogedIn (req, res , next){
    if (req.cookies.token === "") res.send('You Must Login First'); // if token is empty
    else {
        let data = jwt.verify(req.cookies.token, 'secretkey')
        req.user = data; // store user data in req object
    }
    next();
}


app.listen(3000);