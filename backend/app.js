const express = require("express");
// const bodyparse = require("body-parser")
const cors=require("cors")

const app = express();

const port = 3000;

// Expport files -this called mount
const router = require("./Router/auth-router");
const ConnectDb = require(`./databse/db`);

// MODDLEWARE 
// This middleware helps Express read JSON data sent by the frontend in the request body.
app.use(express.json());
app.use(cors());

// middleware la nemahami app.use("/api/auth", router) yachya varati thev.

// routing concept 
app.use("/api/auth", router)

// Connect MongoDB and start server
ConnectDb();

app.listen(port, () => {
    console.log(`server is connected..${port}`);

})