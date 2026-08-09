const express = require("express");
const router = express.Router();

const {
    getTeacherStats
} = require("../controllers/dashboardStatsController");

router.get(
    "/teacher/stats/:teacherId",
    getTeacherStats
);

module.exports = router;