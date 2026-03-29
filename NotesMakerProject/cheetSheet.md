Initilize a project with [npm~init-y] 
Install and require express with [npm~i~express]
Install then setup ejs as a view engine.     
------------------------------------------------------------------------------

🔧 Steps to Implement Editing:
1️⃣ Add an [Edit~Route]: Create a route to handle updates.
2️⃣ Modify File Content: Use [fs.writeFile]() to update the file data. 
3️⃣ Handle Title Changes (Optional): If you want users to rename files, you'll need to use [fs.rename()]. 
-------------------------------------------------------------------------------

# 📝 Example: Editing a Note

app.post('/edit/:fileName', (req, res) => {
    const { details } = req.body;
    fs.writeFile(`./files/${req.params.fileName}`, details, (err) => {
        if (err) return res.status(500).send("Error updating file");
        res.redirect('/');
    });
});
------------------------------------------------------------------------------
# 🎯 Want to Allow File Renaming Too?

app.post('/rename/:fileName', (req, res) => {
    const newTitle = req.body.newTitle.split(' ').join('') + '.txt';
    fs.rename(`./files/${req.params.fileName}`, `./files/${newTitle}`, (err) => {
        if (err) return res.status(500).send("Error renaming file");
        res.redirect('/');
    });
});
------------------------------------------------------------------------------