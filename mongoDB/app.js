const express = require('express');
const app = express();

const userModule = require('./usermodel');

// ::HOME::
app.get('/',(req,res) => {

  res.send('perform   CRUD  operations');
  
});

// ::CREATE::
app.get('/create', async (req,res) => {
  let createdUser = await userModule.create({
    name: 'divyansh',
    username: 'xoxo',
    email: 'xoxo@gmail.com',     
    age: 24
  });
  res.send(createdUser);
});
app.get('/create2', async (req,res) => {
  let createdUser = await userModule.create({
    name: 'afjal',
    username: 'hehe',
    email: 'xsd@.com',     
    age: 26
  });
  res.send(createdUser);
});

// ::FIND:: ~Read
app.get('/read', async (req, res) => {
  let users = await userModule.find({});
  res.send(users);
})

// ::FIND::
app.get('/find',async (req,res)=>{
 let allUsers = await userModule.find({age:25}).limit(1).select({});
res.send(allUsers)
});

// ::UPDATE::
app.get('/update',async (req,res) => {


  let updateUser = await userModule.findOneAndUpdate(
    { name: "divyansh" }, // Filter: Find the document where name is "Divyansh"
    { $set: { username:'Vipransh', name:'vipransh', age: 25 }}, // Update: Modify the age [username/name/age]fields
    { new: true} // Options: Return the updated document
    );
  res.send(updateUser);
  
});


// ::DELETING::
app.get('/delete',async (req,res)=>{
  let deletedUser= await userModule.deleteOne({name:'divyansh'})
  res.send(deletedUser);
});


// ::SHORTING::
app.get('/short',async (req,res)=>{
 let shordedUsers = await userModule.find().limit().select({name:-1,email:-1,username:-2});

res.send(shordedUsers)
});



app.listen(3000,()=>{
  console.error(`port 3000 running`);
});

