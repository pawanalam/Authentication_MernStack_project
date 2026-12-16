const express = require("express");
// const bodyparse = require("body-parser")
// const cors=require("cors")

const app = express();

const port = 3000;

// expport files -this called mount
// const databse = require(`./databse/db`);
const router = require("./Router/auth-router");

// routing concept 
app.use("/api/auth", router)

// MODDLEWARE 
// is middleware used in Express.js to parse incoming JSON data from the request body.
// app.use(bodyparse.json())
// This middleware helps Express read JSON data sent by the frontend in the request body.
app.use(express.json());
// Allows frontend-backend communication across origins.
// This middleware helps Express read JSON data sent by the frontend in the request body.
// app.use(cors());


app.listen(port, () => {
    console.log(`server is connected..${port}`);

})