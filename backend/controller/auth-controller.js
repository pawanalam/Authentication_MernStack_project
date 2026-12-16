// "/"
const register = async (req, res) => {

    try {
        console.log("NEW REGISTER CONTROLLER RUNNING");
        // res.status(200).send("hellow");
        console.log(req.body);
        res.status(200).json({ mesage: req.body });
               
    } catch (error) {
        console.log(error);

    }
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

module.exports = { register, home }