const express = require("express");

const router = express.Router();

const {
    getCourses,
    getCourse,
    addCourse,
    updateCourse,
    deleteCourse
} = require("../controllers/courseController");


// =====================================================
// COURSES
// =====================================================

// Get all courses
router.get(
    "/courses",
    getCourses
);


// Get single course
router.get(
    "/courses/:id",
    getCourse
);


// Add course
router.post(
    "/courses",
    addCourse
);


// Update course
router.put(
    "/courses/:id",
    updateCourse
);


// Delete course
router.delete(
    "/courses/:id",
    deleteCourse
);


module.exports = router;