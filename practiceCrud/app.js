const express = require('express');
const app = express();
const path = require('path');// used on app.use(express.static(path.join(__dirname, 'public')));
const userModel = require('./models/user');
const user = require('./models/user');


app.set('view engine','ejs'); //setingUp views engine
app.use(express.json());// setting-up parsers
app.use(express.urlencoded({ extended: true}));// setting-up parsers
app.use(express.static(path.join(__dirname, 'public')));// setting-up parsers for~joining path for frontend data files to connect with backend.




    
// root route (home route)  (get route)  (index route)  
app.get('/', (req,res) => {
    res.render('index');    
});

// post request for CREATE new user
app.post('/create', async (req,res) => {    
// Destructuring
let {name, email, image} = req.body;
    let createdUser = await userModel.create({
        // name: req.body.name,
        name,
        email, 
        image: image,
    });
    // res.send(createdUser);
    res.redirect('/read');
}); 

// get request for READ all users  (get route)  (read route)  
app.get('/read', async (req, res) => {
    try {
        let users = await userModel.find(); 
        res.render('read', { users});
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).send("Server Error");
    }
});



// get request for updating user by id  (get route)  (update route)
app.get('/edit/:id', async (req,res) => {
    let user = await userModel.findOne({_id: req.params.id});
    res.render('edit', { user});
});

// Update route for Edit
app.post('/update/:id', async (req,res) => {
    // Destructuring
let {name, email, image} = req.body;
    let user = await userModel.findOneAndUpdate({_id: req.params.id}, {image, email, name}, {new:true});
    res.redirect("/read");
});
                    
// get request for deleting user by id  (delete request)  (delete route)
app.get('/delete/:id', async(req,res) => {
    let users = await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect("/read");  
})


app.listen(3000, function(){
    console.log(`its running...`);
    
})      
