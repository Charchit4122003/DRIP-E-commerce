const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

function connectToDb() {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then((response) => {
      console.log("database connected succesfully");
    })
    .catch((error) => {
      console.log(error, console.log("failed to database"));
    });
}

module.exports = connectToDb;
