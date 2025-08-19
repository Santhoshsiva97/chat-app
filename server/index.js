const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
require("dotenv").config();

app.use(cors());
app.use(express.json());

const db = mongoose.connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const server = app.listen(process.env.PORT, () => {
    console.log(`Listing on port ${process.env.PORT}!`)
    return "Hello";
});

