const express = require("express");
// const bodyparse = require("body-parser")
// const cors=require("cors")

const app = express();

const port = 3000;

// Expport files -this called mount
// const databse = require(`./databse/db`);
const router = require("./Router/auth-router");

// MODDLEWARE 
// This middleware helps Express read JSON data sent by the frontend in the request body.
app.use(express.json());

// middleware ko hameshya app.use("/api/auth", router) isake uppar rakho

// routing concept 
app.use("/api/auth", router)




app.listen(port, () => {
    console.log(`server is connected..${port}`);

})