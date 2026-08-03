const express = require("express");
const fs = require("fs");
const status = require("express-status-monitor");
const app = express();
const port = 8000;

app.use(status());

// app.get("/",(req,res)=>{
//     fs.readFile("task.txt",(error,data)=>{
//         if(error){
//                res.end("something is wrong :",error);
//         }else{
//             res.end(data);
//         }
//     });
// });

app.get("/",(req,res)=>{
   const stream = fs.createReadStream("task.txt","utf-8");

   stream.on("data",(chunk)=>{
       res.write(chunk);
   });

   stream.on("end",()=>{
    res.end("completed");
   });
});
app.listen(port,()=>{
    console.log("started on http://localhost:8000");
});