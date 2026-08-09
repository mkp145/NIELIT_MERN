const express = require("express");
const router = express.Router();

const { getStudent } = require("../controllers/studentController");

// GET Student by User ID
router.get("/student/:userId", getStudent);

module.exports = router;