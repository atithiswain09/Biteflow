require("dotenv").config();
const express = require("express");

const app = express();

const cookieParser=require('cookie-parser');
const authRoutes=require('./routes/auth.routes');
const foodRoutes=require("./routes/food.routes");
app.use(cookieParser());
app.use(express.json());


// app.get("/", (req, res) => {
//   res.status(201).send("Hello World!!");
// });

app.use('/api/v1/auth',authRoutes);
app.use('/api/food',foodRoutes);
module.exports = app;
