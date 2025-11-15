
require("dotenv").config();
const dbConnect = require("./src/middlewares/config/dbConnect");
const cors = require("cors");
const express = require("express");
const app = express();
const authRoutes = require("./src/routes/authRoutes")
const dashRoutes = require("./src/routes/dashRoutes")

dbConnect();

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use("", authRoutes);
app.use("",dashRoutes);

// Start the server

const PORT = process.env.PORT || 5002;
app.listen(PORT, ()=>{
    console.log(`Server is running at port ${PORT}`);
});

