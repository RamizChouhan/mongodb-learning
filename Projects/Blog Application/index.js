const express = require("express");
const app = express();
const path = require("path");
const userRoutes = require("./routes/user");
const mongoose = require("mongoose");
const PORT = 8000;

mongoose.connect('mongodb://localhost:27017/blogify')
        .then((e)=> console.log("Mongodb Connected"))
        .catch((e)=> console.log("Mongodb Not Connected"));



app.use(express.urlencoded({extended:false}));
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));


app.get("/",(req,res)=>{
    return res.render("home");
})

app.use("/user",userRoutes);
app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);
})