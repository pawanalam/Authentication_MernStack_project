const User = require("../models/schema")

// "/"
const register = async (req, res) => {

    try {

        // Receive data from frontend
        // console.log(req.body); // to check data in terminal

        // Get email from frontend using distructuring
        let { email } = req.body;

        // if duplicatee email come 
        const checkEmail = await User.findOne({ email: email })

        if (checkEmail) {
            // why use retuurn - return does two things:
            // - Sends the response to the frontend.
            // - Immediately stops executing the current function.
            return res.status(409).json({
                message: "Email already exists"
            })
        }

        let data = new User(req.body);

        // Save data in MongoDB
        await data.save();

        res.status(201).json({
            message: "Registration successful"
        });


    } catch (error) {
        res.status(500).json({
            message: "server error",
            error: error.message

        })

    }
}

"/login"
const login = async (req, res) => {

    console.log(req.body);

}

// "/home" 
const home = async (req, res) => {

    try {

        res.json([
            { name: "Pawan", age: 22 },
            { name: "Rahul", age: 23 }
        ]);
    } catch (error) {
        res.status(400).send({ msg: "page not fount" })

    }

}

module.exports = { register, home, login }