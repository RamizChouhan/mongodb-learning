const express = require("express");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io")

const app = express();
const server = http.createServer(app);

app.use(express.static(path.resolve("./public")));

const io = new Server(server); // it handle socket.io related things

//socket.io
io.on("connection", (socket) => {
    socket.on("user-message", (message) => {
        io.emit("message", message);
    })
});

app.get("/", (req, res) => {
    return res.sendFile("/public/index.html");
});



server.listen(9000, () => console.log(`server started on port http://localhost:${9000}`))