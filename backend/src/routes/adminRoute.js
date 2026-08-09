const express = require("express");

const router = express.Router();


// =====================================================
// CONTROLLER
// =====================================================

const {

    // Dashboard
    getAdminStats,

    // Students
    getStudents,
    getStudent,
    updateStudent,
    deleteStudent,

    // Teachers
    getTeachers,
    getAdminTeacher,
    updateTeacher,
    deleteTeacher,

    // Admin Profile
    getAdminProfile,
    updateAdminProfile

} = require("../controllers/adminController");


// =====================================================
// UPLOAD MIDDLEWARE
// =====================================================

const uploadAdminProfile =
    require("../middlewares/config/adminUpload");


// =====================================================
// ADMIN DASHBOARD
// =====================================================

router.get(
    "/stats",
    getAdminStats
);


// =====================================================
// STUDENTS
// =====================================================

router.get(
    "/students",
    getStudents
);

router.get(
    "/students/:userId",
    getStudent
);

router.put(
    "/students/:userId",
    updateStudent
);

router.delete(
    "/students/:id",
    deleteStudent
);


// =====================================================
// TEACHERS
// =====================================================

router.get(
    "/teachers",
    getTeachers
);

router.get(
    "/teachers/:userId",
    getAdminTeacher
);

router.put(
    "/teachers/:userId",
    updateTeacher
);

router.delete(
    "/teachers/:id",
    deleteTeacher
);


// =====================================================
// ADMIN PROFILE
// =====================================================

// Get admin profile

router.get(
    "/profile/:userId",
    getAdminProfile
);


// Update admin profile + profile image

router.put(

    "/profile/:userId",

    uploadAdminProfile.single(
        "profileImage"
    ),

    updateAdminProfile

);


// =====================================================
// EXPORT
// =====================================================

module.exports = router;