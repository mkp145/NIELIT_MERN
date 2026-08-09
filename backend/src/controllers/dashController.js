require("dotenv").config();
const jwt = require("jsonwebtoken");

/* ============================
   STUDENT DASHBOARD
============================ */

const stdDashboard = (req, res) => {

    jwt.verify(req.token, process.env.JWT_SECRET, (err, authData) => {

        if (err) {
            return res.status(401).json({
                success: false,
                message: "Invalid Token"
            });
        }

        if (authData.role !== "student") {
            return res.status(403).json({
                success: false,
                message: "Access Denied. Student Only."
            });
        }

        res.status(200).json({
            success: true,
            user: authData
        });

    });

};


/* ============================
   TEACHER DASHBOARD
============================ */

const teacherDashboard = (req, res) => {

    jwt.verify(req.token, process.env.JWT_SECRET, (err, authData) => {

        if (err) {
            return res.status(401).json({
                success: false,
                message: "Invalid Token"
            });
        }

        if (authData.role !== "teacher") {
            return res.status(403).json({
                success: false,
                message: "Access Denied. Teacher Only."
            });
        }

        res.status(200).json({
            success: true,
            user: authData
        });

    });

};


/* ============================
   ADMIN DASHBOARD
============================ */

const adminDashboard = (req, res) => {

    jwt.verify(req.token, process.env.JWT_SECRET, (err, authData) => {

        if (err) {
            return res.status(401).json({
                success: false,
                message: "Invalid Token"
            });
        }

        if (authData.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access Denied. Admin Only."
            });
        }

        res.status(200).json({
            success: true,
            user: authData
        });

    });

};


module.exports = {
    stdDashboard,
    teacherDashboard,
    adminDashboard
};