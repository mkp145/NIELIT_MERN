require("dotenv").config();
const User = require("../models/userModel");
const JWT = require("jsonwebtoken");

const stdDashboard = async (req, res)=>{
    JWT.verify(req.token, process.env.JWT_SECRET,(err,authData)=>{
        if (err)
        {
            res.status(400).json({message: "Invalid token."})
        }else{
            res.status(200).json({authData})
        }
    })
}

module.exports = { stdDashboard };