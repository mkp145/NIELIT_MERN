const Teacher = require("../models/teacherModel");
const User = require("../models/userModel");


// ======================================
// GET TEACHER DETAILS
// ======================================

const getTeacher = async (req, res) => {

    try {

        const teacher = await Teacher.findOne({
            userId: req.params.userId
        });

        if (!teacher) {

            return res.status(404).json({
                success: false,
                message: "Teacher not found"
            });

        }

        return res.status(200).json(teacher);

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};


// ======================================
// GET ALL TEACHERS - ADMIN
// ======================================

const getTeachers = async (req, res) => {

    try {

        const teachers = await Teacher.find()
            .sort({ _id: -1 });

        return res.status(200).json({
            success: true,
            teachers
        });

    } catch (err) {

        console.error("Get Teachers Error:", err);

        return res.status(500).json({
            success: false,
            message: "Failed to load teachers"
        });

    }

};


// ======================================
// GET SINGLE TEACHER - ADMIN
// ======================================

const getAdminTeacher = async (req, res) => {

    try {

        const teacher = await Teacher.findOne({
            userId: req.params.userId
        });

        if (!teacher) {

            return res.status(404).json({
                success: false,
                message: "Teacher not found"
            });

        }

        return res.status(200).json({
            success: true,
            teacher
        });

    } catch (err) {

        console.error("Get Teacher Error:", err);

        return res.status(500).json({
            success: false,
            message: "Failed to load teacher"
        });

    }

};


// ======================================
// UPDATE TEACHER - ADMIN
// ======================================

const updateTeacher = async (req, res) => {

    try {

        const teacher = await Teacher.findOne({
            userId: req.params.userId
        });

        if (!teacher) {

            return res.status(404).json({
                success: false,
                message: "Teacher not found"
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

            if (req.body[field] !== undefined) {

                teacher[field] = req.body[field];

            }

        });


        await teacher.save();


        return res.status(200).json({

            success: true,

            message: "Teacher updated successfully",

            teacher

        });

    } catch (err) {

        console.error("Update Teacher Error:", err);

        return res.status(500).json({

            success: false,

            message: "Failed to update teacher"

        });

    }

};


// ======================================
// DELETE TEACHER - ADMIN
// ======================================

const deleteTeacher = async (req, res) => {

    try {

        const teacher = await Teacher.findById(
            req.params.id
        );


        if (!teacher) {

            return res.status(404).json({

                success: false,

                message: "Teacher not found"

            });

        }


        const userId = teacher.userId;


        // Delete teacher profile

        await Teacher.findByIdAndDelete(
            req.params.id
        );


        // Delete associated login account

        if (userId) {

            try {

                await User.findOneAndDelete({
                    userId: userId
                });

            } catch (userError) {

                console.log(
                    "User deletion warning:",
                    userError.message
                );

            }

        }


        return res.status(200).json({

            success: true,

            message:
                "Teacher and associated account deleted successfully"

        });

    } catch (err) {

        console.error("Delete Teacher Error:", err);

        return res.status(500).json({

            success: false,

            message: "Failed to delete teacher"

        });

    }

};


// ======================================
// UPLOAD TEACHER PROFILE PHOTO
// ======================================

const uploadTeacherProfile = async (req, res) => {

    try {

        const teacher = await Teacher.findOne({
            userId: req.params.userId
        });


        if (!teacher) {

            return res.status(404).json({

                success: false,

                message: "Teacher not found"

            });

        }


        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please select an image."

            });

        }


        // Cloudinary URL

        teacher.profileImage = req.file.path;

        await teacher.save();


        return res.status(200).json({

            success: true,

            message:
                "Profile photo updated successfully.",

            image: teacher.profileImage,

            teacher

        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({

            success: false,

            message: err.message

        });

    }

};


// ======================================
// EXPORT
// ======================================

module.exports = {

    getTeacher,

    getTeachers,

    getAdminTeacher,

    updateTeacher,

    deleteTeacher,

    uploadTeacherProfile

};