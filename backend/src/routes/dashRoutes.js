const express = require("express");
const router = express.Router();

const {
    stdDashboard,
    teacherDashboard,
    adminDashboard
} = require("../controllers/dashController");

// ============================
// JWT Verify Middleware
// ============================

const JWT_Verify = (req, res, next) => {

    const bearerHeader = req.headers["authorization"];

    if (!bearerHeader) {
        return res.status(401).json({
            success: false,
            message: "Token Missing"
        });
    }

    const bearerToken = bearerHeader.split(" ")[1];

    req.token = bearerToken;

    next();
};

// ============================
// Student Dashboard
// ============================

router.get("/student", JWT_Verify, stdDashboard);

// ============================
// Teacher Dashboard
// ============================

router.get("/teacher", JWT_Verify, teacherDashboard);

// ============================
// Admin Dashboard
// ============================

router.get("/admin", JWT_Verify, adminDashboard);

module.exports = router;