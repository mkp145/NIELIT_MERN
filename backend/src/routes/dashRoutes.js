const express = require("express");
const { stdDashboard } = require("../controllers/dashController");
const router = express.Router();

const JWT_Verify = (req, res, next) => {
    const bearerHeader = req.headers['authorization'];
    if (typeof bearerHeader !== 'undefined') {
        const bearerToken = (bearerHeader.split(" "))[1];
        req.token = bearerToken;
        next();
    }
    else {
        res.status(404).json({ message: "Token in invalid." })
    }
}

router.post("/login/stddashboard", JWT_Verify, stdDashboard);
//make the make dashboard area


module.exports = router;
