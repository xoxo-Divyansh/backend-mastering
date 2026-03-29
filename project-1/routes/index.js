const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.render("index");
});

router.post("/register", (req, res) => {
    let{fullname, email, usrename} = req.body;
});

module.exports = router;
 
