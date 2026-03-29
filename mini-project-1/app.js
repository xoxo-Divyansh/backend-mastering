const express = require("express");
const app = express();
const userModel = require("./models/user");
const postModel = require("./models/post");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// const multer= require('multer')
// const upload = multer()


app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, '/tmp/my-uploads')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})

const upload = multer({ storage: storage })

// index page (get)
app.get("/", (req, res) => {
  res.render("index");
});

app.get('/test', (req,res) => {
  res.render('test');
});

// Uplode page (get)
app.post('/upload', (req,res) =>{
  console.log(req.files);
} )


// register|create: User_: Encrypting "Password"(post)
app.post("/register", async (req, res) => {
  let { email, password, username, age, name } = req.body; //console.log(req.body)

  let user = await userModel.findOne({ email });
  if (user) return res.status(500).send("User already exists");
  if (!email || !password || !username || !age || !name)
    return res.status(500).send("Please fill all the fields");
  bcrypt.genSalt(10, (err, salt) => {
    // salt is used to hash the password
    bcrypt.hash(password, salt, async (err, hash) => {
      //(hash) is the hashed password
      let user = await userModel.create({
        name,
        username,
        age,
        email,
        password: hash,
      });
      let token = jwt.sign({ email: email, userid: user._id }, "_secretkey");
      res.cookie("token", token);
      res.redirect("/profile");
    });
  });
});

// login PAge:(get)
app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/edit/:id", isLoggedIn, async (req, res) => {
  let post = await postModel.findOne({_id: req.params.id}).populate('user');

  res.render('edit', { post})
});

app.post("/update/:id", isLoggedIn, async (req, res) => {
  let post = await postModel.findOneAndUpdate({_id: req.params.id}, {content: req.body.content});
  res.redirect('/profile')
});

// Post Creation:(post)
app.post("/post", isLoggedIn, async (req, res) => {
  let user = await userModel.findOne({ email: req.user.email });
  let { content } = req.body; // destructuring content from req.body

  let post = await postModel.create({
    user: user._id,
    content
  });
  user.posts.push(post._id); // add the post id to the user's posts array
  await user.save();
  res.redirect('/profile');
});

// Profile Page:(get)
app.get("/profile", isLoggedIn, async (req, res) => {
  // console.log(req.user)
  let user = await userModel.findOne({ email: req.user.email }).populate('posts'); // find and populate the posts data
  res.render("profile", {user});
});

app.get("/like/:id", isLoggedIn, async (req, res) => {
    let post = await postModel.findOne({_id: req.params.id }).populate('user');

    if (!post) {
        return res.status(404).send("Post not found");
    }

    post.likes = post.likes || [];

    if (post.likes.indexOf(req.user.userid) === -1) {
        post.likes.push(req.user.userid);
    } else {
        post.likes.splice(post.likes.indexOf(req.user.userid), 1);
    }

    await post.save();
    res.redirect('/profile');
});

// middleware to check if user is logged in:::
function isLoggedIn(req, res, next) {
  // console.log(req.cookies)
  if (req.cookies.token === "") // check if token is empty
    res.redirect("/login" ); // res.send('You Must Be login Frist') // if token is empty, redirect to login page
  else {
    let data = jwt.verify(req.cookies.token, "_secretkey");
    req.user = data; // store user data in request object
    // console.log(data);
    next();
  }
}

app.post("/login", async (req, res) => {
  let { email, password } = req.body; //console.log(req.body)

  let user = await userModel.findOne({ email });
  if (!user) return res.status(500).send("Sorry, Somoething went wrong");

  bcrypt.compare(password, user.password, (err, result) => {
    // compare entered password with the hashed password
    // if (err) return res.status(500).send('Sorry, Something went wrong');
    if (result) {
      let token = jwt.sign({ email: email, userid: user._id }, "_secretkey");
      res.cookie("token", token);
      res.status(200).redirect("/profile");
    } else res.redirect("/login");
  });
});

app.get("/logout", (req, res) => {
  res.cookie("token", "");
  res.redirect("/login");
});

app.listen(3000);
