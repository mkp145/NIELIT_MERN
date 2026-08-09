const express = require("express");

const router = express.Router();


// ======================================
// MULTER + CLOUDINARY UPLOAD
// ======================================

const upload = require("../middlewares/config/upload");


// ======================================
// TEACHER CONTROLLER
// ======================================

const {
    getTeacher,
    getTeachers,
    getAdminTeacher,
    updateTeacher,
    deleteTeacher,
    uploadTeacherProfile
} = require("../controllers/teacherController");


// ======================================
// TEACHER PROFILE
// ======================================

// Get teacher details

router.get(
    "/teacher/:userId",
    getTeacher
);


// ======================================
// ADMIN - ALL TEACHERS
// ======================================

// Get all teachers

router.get(
    "/admin/teachers",
    getTeachers
);


// ======================================
// ADMIN - SINGLE TEACHER
// ======================================

// Get single teacher

router.get(
    "/admin/teachers/:userId",
    getAdminTeacher
);


// ======================================
// ADMIN - UPDATE TEACHER
// ======================================

router.put(
    "/admin/teachers/:userId",
    updateTeacher
);


// ======================================
// ADMIN - DELETE TEACHER
// ======================================

router.delete(
    "/admin/teachers/:id",
    deleteTeacher
);


// ======================================
// TEACHER PROFILE PHOTO
// ======================================

router.put(
    "/teacher/upload/:userId",
    upload.single("photo"),
    uploadTeacherProfile
);


// ======================================
// EXPORT
// ======================================

module.exports = router;