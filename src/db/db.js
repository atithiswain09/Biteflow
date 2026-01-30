const mongoose = require("mongoose");

function connectDB() {
  mongoose
    .connect("mongodb://localhost:27017/Zomato_MERN")
    .then(() => {
      console.log("MongoDb is Connected Succesfully!");
    })
    .catch((err) => {
      console.log("Mongo DB is Not Connected succesfully!!", err);
    });
}

module.exports = connectDB;
