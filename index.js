const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv').config();
const userRoute = require('./routes/user');
const authRoute = require('./routes/auth');

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.use("/api/users", userRoute);
app.use("/api/auth", authRoute);


mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("Could not connect to MongoDB", err));



app.listen(process.env.PORT || 5000, () => {
    console.log("Server is running on port 5000");
});