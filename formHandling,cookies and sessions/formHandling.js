const express = require('express');
const app = express();
const path = require('path'); // requiring path from express for using it.

app.use(express.json());// it is used to convert frontend 
app.use(express.urlencoded({extended: true })); // it convert the 
app.use(express.static(path.join(__dirname, `public`))) //connectin-all-static-files~[imgs/vides/js/styles].
app.set('view engine', 'ejs'); //seting-UP [view engine | ejs].


app.get('/', (req, res) => {
  res.render('index');
});
app.get('/about', (req, res) => {
  res.send('about');  
});

app.listen(3000, () =>{
  console.log('running');
  
}); 