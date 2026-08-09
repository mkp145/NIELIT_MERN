const express = require("express");
const router = express.Router();

const upload = require("../middlewares/config/uploadAssignment");

const {
    uploadAssignment,
    getTeacherAssignments,
    getStudentAssignments,
    downloadAssignment,
    deleteAssignment
} = require("../controllers/assignmentController");

// ================================
// Upload Assignment
// ================================
router.post(
    "/assignment/upload",
    upload.single("file"),
    uploadAssignment
);

// ================================
// Download Assignment
// ================================
router.get(
    "/assignment/download/:id",
    downloadAssignment
);

// ================================
// Teacher Assignments
// ================================
router.get(
    "/assignment/teacher/:teacherId",
    getTeacherAssignments
);

// ================================
// Student Assignments
// ================================
router.get(
    "/assignment/student/:semester",
    getStudentAssignments
);

router.delete(
    "/assignment/:id",
    deleteAssignment
);

module.exports = router;