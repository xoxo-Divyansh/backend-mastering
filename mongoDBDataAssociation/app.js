const userModel = require('./models/user'); // Import user model
const postModel = require('./models/post'); // Import post model
const express = require('express'); // Import Express framework
const app = express(); // Create Express app

app.get('/', (req, res) => {
    res.send("index"); // Root route returns "index"
});

app.get('/create', async (req, res) => {
    // Create a new user with sample data
    let user = await userModel.create({
        username: 'Vipransh',
        email: 'vip@gmail.com',
        age: 24
    });
    res.send(user); // Send created user as response
});


app.get('/post/create', async (req, res) => {
    // Create a new post with sample data and user reference
    let post = await postModel.create({
        postdata: "keyse hoo aap log",
        user: '6830ff3fed64cb9dc8241b86' // Reference to user ID
    });

    // Find the user by ID
    let user = await userModel.findOne({ _id: "6830ff3fed64cb9dc8241b86" });
        // Add the post ID to the user's posts array
        user.posts.push(post._id); // Add post ID to user's posts array
        await user.save(); // Save updated user
        res.send({ post, user }); // Send both post and user as response

});

app.listen(3000); // Start server on port 3000