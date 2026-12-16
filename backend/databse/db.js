const mongoose = require("mongoose")

const mongodb = async() => {
    await mongoose.connect("mongodb://localhost:27017/RegisterUser")
        .then((value) => {
            console.log("dstabse connected");
        }).catch((e) => {
            console.log(`database is not connected ${e}`);

        })
}

module.exports = mongodb();