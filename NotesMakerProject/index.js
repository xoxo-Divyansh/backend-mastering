const express = require('express'); //require Express
const app = express(); // store Express in app var
const path = require('path');//setting-up requring path from express 
const fs = require('node:fs'); //seting-up fs (file system) module for 

app.use(express.json()); //parser
app.use(express.urlencoded({extended: true })); // parser
app.set('view engine', 'ejs');//sting-up view engine
app.use(express.static(path.join(__dirname,'public')));//connecting express to all static files.

// ROUTE [/]:

app.get('/',(req,res)=>{
    fs.readdir(`./files`,(err,files)=>{
        res.render('index',{files:files}); 
    }) 
})

// GET [/files/:fileName]~ ROUTE
app.get('/files/:fileName',(req, res)=>{
    fs.readFile(`./files/${req.params.fileName}`,"utf-8", function(err, filedata) {      
    res.render('show', {fileName: req.params.fileName , filedata: filedata});
    

      })
  })

// EDIT page
app.get('/edit/:fileName',(req, res)=>{
        res.render('edit',{fileName: req.params.fileName});

      })

    //   post
app.post('/edit',(req, res)=>{
    console.log(req.body);
        fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new}`,(err)=>{
            res.redirect('/')
        });

      })

   
// POST~ ROUTE then redirect to [/] route
 app.post('/create', (req, res)=>{
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function (err) {
        res.redirect('/')
     })

 })

 
// PORT LISTEN at 3000 port
app.listen(3000,()=>{
    // console.log(`I'm ONN!`); 
});