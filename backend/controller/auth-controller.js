const User = require("../models/schema")
const bcrypt = require("bcrypt")

// "/"
const register = async (req, res) => {

    try {
        // console.log(req.body); // to check data in terminal

        // Get email from frontend using distructuring
        let { name, email, password } = req.body;

        // if duplicatee email come 
        const checkEmail = await User.findOne({ email: email })

        if (checkEmail) {
            // why use retuurn - return does two things:
            // - Sends the response to the frontend.
            // - Immediately stops executing the current function.
            return res.status(409).json({
                message: "This email already exists"
            })
        }

        // It controls how much computational work bcrypt performs when generating a password hash.
        const salRount = 10;
        const hashPassword = await bcrypt.hash(password, salRount);

        // let data = new User(req.body);
        let data = new User({
            name: name,
            email: email,
            password: hashPassword
        });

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

// "/login"
const login = async (req, res) => {

    // console.log(req.body);

    try {

        let { email } = req.body //distructure 
        let password = req.body.password //not distructure 

        // const checkEmail = await User.findOne({ email: email });
        const userExist = await User.findOne({ email })

        if (!userExist) {
            return res.status(401).json({
                message: "invalid email or password"
            })
        }

        // Compare entered password with stored hash
        const isPasswordMatch = await bcrypt.compare(
            password,
            userExist.password
        );

        if (!isPasswordMatch) {
            return res.status(401).json({
                message: "invalid email or password"
            })
        }

        return res.status(200).json({
            message: "Login successfully",
            user: {
                name: userExist.name,
                email: userExist.email
            }
        })


    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error: error.message
        })

    }

}

// "/home" 
const home = async (req, res) => {

    try {
        const users = await User.find();

        return res.status(200).json({
            message: "Users fetched successfully",
            users: users
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }

}

//"/userDelete/:id"
const deleteUser = async (req, res) => {

    try {
        const id = req.params.id;

        const user = await User.deleteOne({ _id: id });


        // {
        //     acknowledged: true, 
        //         deletedCount: 0 
        // }

        // here we use user.deletedCount
        if (user.deletedCount === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

         res.status(200).json({
            message: "User deleted successfully"
        })


    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }

}

const updateUser = async (req, res) => {

    const id = req.params.id;
    const { name, email } = req.body

    console.log(id, name, email);

    const user = await User.updateOne(
        { _id: id }, {
        $set: {
            name: name,
            email: email
        }
    })

    console.log(user);


    if (user.matchedCount === 0) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json({
        message: "User updated successfully",
    });
}

module.exports = { register, home, login, deleteUser, updateUser }