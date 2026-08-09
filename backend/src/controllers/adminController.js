const Student = require("../models/studentModel");
const Teacher = require("../models/teacherModel");
const User = require("../models/userModel");
const Admin = require("../models/adminModel");


// =====================================================
// GET ALL STUDENTS
// =====================================================

// =====================================================
// GET ALL STUDENTS
// =====================================================

const getStudents = async (req, res) => {

    try {

        const students =
            await Student.find()
                .sort({
                    createdAt: -1
                });

        res.status(200).json({

            success: true,

            students

        });

    } catch (err) {

        console.log(
            "Get Students Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to load students"

        });

    }

};

// =====================================================
// GET SINGLE STUDENT
// =====================================================

const getStudent = async (req, res) => {

    try {

        const student =
            await Student.findOne({

                userId:
                    req.params.userId

            });

        if (!student) {

            return res.status(404).json({

                success: false,

                message:
                    "Student not found"

            });

        }

        res.status(200).json({

            success: true,

            student

        });

    } catch (err) {

        console.log(
            "Get Student Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to load student"

        });

    }

};

// =====================================================
// ADMIN DASHBOARD STATS
// =====================================================

const getAdminStats = async (req, res) => {

    try {

        const students =
            await Student.countDocuments();

        const teachers =
            await Teacher.countDocuments();

        res.status(200).json({

            success: true,

            students,

            teachers,

            courses: 0,

            notices: 0

        });

    } catch (err) {

        console.log(
            "Admin Stats Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to load admin statistics"

        });

    }

};

// =====================================================
// UPDATE STUDENT
// =====================================================

const updateStudent = async (req, res) => {

    try {

        const student =
            await Student.findOne({

                userId:
                    req.params.userId

            });

        if (!student) {

            return res.status(404).json({

                success: false,

                message:
                    "Student not found"

            });

        }

        const allowedFields = [

            "fullName",
            "email",
            "phone",
            "gender",
            "programme",
            "semester",
            "department",
            "qualification",
            "address",
            "dob"

        ];

        allowedFields.forEach((field) => {

            if (
                req.body[field] !== undefined
            ) {

                student[field] =
                    req.body[field];

            }

        });

        await student.save();

        res.status(200).json({

            success: true,

            message:
                "Student updated successfully",

            student

        });

    } catch (err) {

        console.log(
            "Update Student Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to update student"

        });

    }

};

// =====================================================
// DELETE STUDENT
// =====================================================

const deleteStudent = async (req, res) => {

    try {

        const student =
            await Student.findById(
                req.params.id
            );

        if (!student) {

            return res.status(404).json({

                success: false,

                message:
                    "Student not found"

            });

        }

        const userId =
            student.userId;

        await Student.findByIdAndDelete(
            req.params.id
        );

        if (userId) {

            await User.findOneAndDelete({

                userId: userId

            });

        }

        res.status(200).json({

            success: true,

            message:
                "Student and associated account deleted successfully"

        });

    } catch (err) {

        console.log(
            "Delete Student Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to delete student"

        });

    }

};

// =====================================================
// GET ALL TEACHERS
// =====================================================

const getTeachers = async (req, res) => {

    try {

        const teachers =
            await Teacher.find()
                .sort({
                    createdAt: -1
                });

        res.status(200).json({

            success: true,

            teachers

        });

    } catch (err) {

        console.log(
            "Get Teachers Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to load teachers"

        });

    }

};

// =====================================================
// GET SINGLE TEACHER
// =====================================================

const getAdminTeacher = async (req, res) => {

    try {

        const teacher =
            await Teacher.findOne({

                userId:
                    req.params.userId

            });

        if (!teacher) {

            return res.status(404).json({

                success: false,

                message:
                    "Teacher not found"

            });

        }

        res.status(200).json({

            success: true,

            teacher

        });

    } catch (err) {

        console.log(
            "Get Teacher Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to load teacher"

        });

    }

};

// =====================================================
// UPDATE TEACHER
// =====================================================

const updateTeacher = async (req, res) => {

    try {

        const teacher =
            await Teacher.findOne({

                userId:
                    req.params.userId

            });

        if (!teacher) {

            return res.status(404).json({

                success: false,

                message:
                    "Teacher not found"

            });

        }

        const allowedFields = [

            "fullName",
            "gender",
            "dob",
            "email",
            "phone",
            "department",
            "designation",
            "qualification",
            "specialization",
            "joiningDate"

        ];

        allowedFields.forEach((field) => {

            if (
                req.body[field] !== undefined
            ) {

                teacher[field] =
                    req.body[field];

            }

        });

        await teacher.save();

        res.status(200).json({

            success: true,

            message:
                "Teacher updated successfully",

            teacher

        });

    } catch (err) {

        console.log(
            "Update Teacher Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to update teacher"

        });

    }

};

// =====================================================
// DELETE TEACHER
// =====================================================

const deleteTeacher = async (req, res) => {

    try {

        const teacher =
            await Teacher.findById(
                req.params.id
            );

        if (!teacher) {

            return res.status(404).json({

                success: false,

                message:
                    "Teacher not found"

            });

        }

        const userId =
            teacher.userId;

        await Teacher.findByIdAndDelete(
            req.params.id
        );

        if (userId) {

            await User.findOneAndDelete({

                userId: userId

            });

        }

        res.status(200).json({

            success: true,

            message:
                "Teacher and associated account deleted successfully"

        });

    } catch (err) {

        console.log(
            "Delete Teacher Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to delete teacher"

        });

    }

};

// =====================================================
// GET ADMIN PROFILE
// =====================================================

const getAdminProfile = async (req, res) => {

    try {

        const admin =
            await Admin.findOne({

                userId:
                    req.params.userId

            });

        if (!admin) {

            return res.status(404).json({

                success: false,

                message:
                    "Admin not found"

            });

        }

        res.status(200).json({

            success: true,

            admin

        });

    } catch (err) {

        console.log(
            "Get Admin Profile Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to load admin profile"

        });

    }

};

// =====================================================
// UPDATE ADMIN PROFILE
// =====================================================

const updateAdminProfile = async (req, res) => {

    try {

        console.log(
            "Admin Profile Update:"
        );

        console.log(
            "User ID:",
            req.params.userId
        );

        console.log(
            "Body:",
            req.body
        );

        console.log(
            "File:",
            req.file
        );


        const admin =
            await Admin.findOne({

                userId:
                    req.params.userId

            });

        if (!admin) {

            return res.status(404).json({

                success: false,

                message:
                    "Admin not found"

            });

        }


        // =================================================
        // TEXT FIELDS
        // =================================================

        if (
            req.body.fullName !== undefined
        ) {

            admin.fullName =
                req.body.fullName;

        }

        if (
            req.body.email !== undefined
        ) {

            admin.email =
                req.body.email;

        }

        if (
            req.body.phone !== undefined
        ) {

            admin.phone =
                req.body.phone;

        }

        if (
            req.body.department !== undefined
        ) {

            admin.department =
                req.body.department;

        }

        if (
            req.body.designation !== undefined
        ) {

            admin.designation =
                req.body.designation;

        }

        if (
            req.body.qualification !== undefined
        ) {

            admin.qualification =
                req.body.qualification;

        }

        if (
            req.body.address !== undefined
        ) {

            admin.address =
                req.body.address;

        }


        // =================================================
        // CLOUDINARY PROFILE IMAGE
        // =================================================

        if (req.file) {

            console.log(
                "Cloudinary image URL:",
                req.file.path
            );

            admin.profileImage =
                req.file.path;

        }


        await admin.save();


        return res.status(200).json({

            success: true,

            message:
                "Admin profile updated successfully",

            admin

        });

    } catch (err) {

        console.log(
            "Update Admin Profile Error:",
            err
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to update admin profile",

            error:
                err.message

        });

    }

};

// =====================================================
// EXPORT
// =====================================================

module.exports = {

    // Students
    getStudents,
    getStudent,
    updateStudent,
    deleteStudent,

    // Dashboard
    getAdminStats,

    // Teachers
    getTeachers,
    getAdminTeacher,
    updateTeacher,
    deleteTeacher,

    // Admin Profile
    getAdminProfile,
    updateAdminProfile

};