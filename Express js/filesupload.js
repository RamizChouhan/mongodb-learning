const express = require("express");
const app = express();
const path = require("path");
const PORT = 8000;

const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })


app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.get("/",(req,res)=>{
    console.log("get hit")
    return res.render("index");
});


app.post("/upload",upload.single("profileImage"),(req,res)=>{
    console.log("post hit");
   console.log(req.body);
   console.log(req.file);
   
   return res.redirect("/");
})
app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);
})