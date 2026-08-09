const express = require("express");

const router = express.Router();

const {
    getAdminReport
} = require("../controllers/reportController");


// =====================================================
// ADMIN REPORT
// =====================================================

router.get(
    "/reports",
    getAdminReport
);


module.exports = router;