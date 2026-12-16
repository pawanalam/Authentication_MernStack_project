// "/"
const register = async (req, res) => {

    try {
        res.status(200).json({ mesage: req.body });
        console.log(req.body);
               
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