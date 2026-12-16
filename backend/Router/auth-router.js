const express = require("express");
const router = express.Router();

// export file 
const {home,register} = require("../controller/auth-controller");

router.route("/").post(register)

router.route("/home").get(home)

module.exports = router;