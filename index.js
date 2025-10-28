const User = require("./models/User");
const express = require ("express");
const app = express();
const PORT = process.env.PORT || 2000;
const port = 2000;
const dotenv = require("dotenv");
dotenv.config();
const ejs = require("ejs");
const mongoose = require("mongoose");
const URI = process.env.MONGO_URL
app.set("view engine", "ejs");


mongoose.connect("mongodb+srv://feranmiayodeji24_db_user:yUVuqyqVzH9N3fFP@cluster0.mongodb.net/signupDB")
.then(()=>{
  console.log("Connected to mongodb")
}).catch((err)=>{
  console.log("Not connected", err);


  
})
// let allStudents = [
//   {
//     id: 1,
//     artist: "Doja cat",
//     title: "Jealous type",
//     image: "https://link-to-image.com/essence.jpg",
//     url: "https://audiomack.com/odumodublvck/album/industry-machine-9091112"
//   },
//   {
//     id: 2,
//     artist: "Doja Cat",
//     title: "Lose my mind",
//     image: "https://link-to-image.com/calm-down.jpg",
//     url: "https://open.spotify.com/track/02BcXEH1zJYbXSabPtNlKf?si=6b8f925ce61e49e0"
//   },
//   {
//     id: 3,
//     artist: "Doja cat",
//     title: "Need u more",
//     image: "https://link-to-image.com/last-last.jpg",
//     url: "https://open.spotify.com/track/3DarAbFujv6eYNliUTyqtz?si=96af7e96705f4f68"
//   },
//   {
//     id: 4,
//     artist: "Doja cat",
//     title: "Woman",
//     image: "https://link-to-image.com/unavailable.jpg",
//     url: "https://open.spotify.com/track/6Uj1ctrBOjOas8xZXGqKk4?si=330daa0d9f3c494d"
//   },
//   {
//     id: 5,
//     artist: "Doja Cat",
//     title: "Streets",
//     image: "https://link-to-image.com/pbuy.jpg",
//     url: "https://open.spotify.com/track/60ynsPSSKe6O3sfwRnIBRf?si=aad9f0b3da8d4a04"
//   },
//   {
//     id: 6,
//     artist: "Doja Cat",
//     title: "Paint the town Red",
//     image: "https://link-to-image.com/freemind.jpg",
//     url: "https://open.spotify.com/track/56y1jOTK0XSvJzVv9vHQBK?si=3481d8f81b2e43f7"
//   },
//   {
//     id: 7,
//     artist: "Doja cat",
//     title: "Agora Hills",
//     image: "https://link-to-image.com/understand.jpg",
//     url: "https://open.spotify.com/track/56y1jOTK0XSvJzVv9vHQBK?si=d81927c11f8146a8"
//   },
//   {
//     id: 8,
//     artist: "Doja cat",
//     title: "Georgeous",
//     image: "https://link-to-image.com/peru.jpg",
//     url: "https://open.spotify.com/track/5T0mnzMsyHtmWB7Kou51Ph?si=7b949572737549c0"
//   },
//   {
//     id: 9,
//     artist: "Doja Cat",
//     title: "Rush",
//     image: "https://link-to-image.com/rush.jpg",
//     url: "https://open.spotify.com/track/7KNmIjcmGJIBrhP2s5Vioe?si=36079eee8c124b07"
//   },
//   {
//     id: 10,
//     artist: "Doja Cat",
//     title: "Candy",
//     image: "https://link-to-image.com/love-nwantiti.jpg",
//     url: "https://open.spotify.com/track/1VJwtWR6z7SpZRwipI12be?si=02b55e5eb51a4a6f"
//   }
// ]


// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

// app.get("/emini", (req, res) => {
//   res.sendFile(__dirname + "/index.html")
// })

 app.get("/", (req, res) => {
   res.sendFile(__dirname + "/index.html")
})
app.get("/signup",(req, res)=>{
  res.render("signup", { message: "BEeni won gbaa lets see"});
});

 app.post("/signup", async (req, res) => {
  console.log(req.body);
  res.send("Signup data received");
});
app.get("/signin",(req, res)=>{
  res.render("signin", { message: "BEeni won gbaa lets see"});
});
app.get("/dashboard",(req, res)=>{
  res.render("dashboard", { message: "Beeni won gbaa lets see"});
});

app.listen(port, (err) => {
  if (err) {
    console.log("Error occured while starting the server:", err);
    
  } else {
    console.log("App is running on port 2000");
    
  }
});