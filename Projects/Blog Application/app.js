require('dotenv').config();
const express = require("express");
const app = express();
const path = require("path");
const userRoutes = require("./routes/user");
const blogRoutes = require("./routes/blog");
const mongoose = require("mongoose");
const cookieParse = require("cookie-parser");
const Blog = require("./models/blog");
const User = require("./models/user")
const { checkForAuthenticationCookie } = require("./middlewares/authentication");
const PORT = process.env.PORT || 8000;

// console.log(process.env.MONGO_URL);
//connection
mongoose.connect(process.env.MONGO_URL)
    .then((e) => console.log("Mongodb Connected"))
    .catch((e) => console.log("Mongodb Not Connected"));


//middleware
app.use(express.urlencoded({ extended: false }));
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));


app.use(cookieParse());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")));

//routes
app.get("/", async (req, res) => {
    const allBlogs = await Blog.find({});
    return res.render("home", {
        user: req.user,
        blogs: allBlogs,
    });
})

app.use("/user", userRoutes);
app.use("/blog", blogRoutes);

//port
app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
})