const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors');
const app = express();
const 

app.use(cors()); //accepting request from every website but during production accepts request from provided domain inszide cors()

app.get('/',(req,res) => { 
    res.send('Hello World !');
});

module.exports = app;