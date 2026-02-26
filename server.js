const express = require("express")
const app = express() 

app.set("view engine","ejs")
app.use(express.urlencoded({extended:false}))// this is used to see or recieve the users input in the form
app.use(express.static("public"))

app.get("/",(req,res) =>{
    res.render("homepage")
})

app.get("/login",(req,res) =>{
    res.render("login")
})

app.post("/register",(req,res) =>{

    //validating user input
const errors =[]

if(typeof req.body.username !== "string") req.body.username = ""
if(typeof req.body.password !== "string") req.body.password = ""

req.body.username = req.body.username.trim()

if(!req.body.username) error.push("you must provide a username.")
if(req.body.username && req.body.username.lenght < 3) error.push("username must be at least 3 characters.")
if(req.body.username && req.body.username.lenght > 10) error.push("username cannot be more than 10 characters.")
if(req.body.username && !req.body.username.match(/^[a-zA-Z0-9]$%&*/)) error.push("username can only contain letters and numbers")
if(errors.lenght){
  return res.render("homepage",{errors})
 } else{
      res.send("thank you for filling out the form.")
    }


})

app.listen(3000)