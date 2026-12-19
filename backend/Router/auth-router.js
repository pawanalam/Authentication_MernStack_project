const express = require("express");
const router = express.Router();

// export file 
const {home,register,login,deleteUser,updateUser} = require("../controller/auth-controller");

router.route("/").post(register)

router.route("/login").post(login)

router.route("/home").get(home)

router.route("/userDelete/:id").delete(deleteUser)

router.route("/updateUser/:id").put(updateUser)

module.exports = router;