const {Router} = require("express");
const multer = require("multer");
const path = require("path");
const router = Router();
const Blog = require("../models/blog");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null,path.resolve(`./public/upload`));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null,fileName);
  }
})

const upload = multer({ storage: storage })

router.get("/add-new",(req,res)=>{
 return res.render("addBlog",{
    user:req.user,
 })
});

router.post("/", upload.single("coverImage"),async (req,res)=>{
    const {title,body} = req.body;
 const blog = Blog.create({
      title,
      body,
      createdBy:req.user._id,
      coverImageURL: `upload/${req.file.filename}`
 });
 return res.redirect("/");
});

module.exports = router;