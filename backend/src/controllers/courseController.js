const Course = require("../models/courseModel");

// =====================================================
// GET ALL COURSES
// =====================================================

const getCourses = async (req, res) => {
    try {

        const courses = await Course.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            courses
        });

    } catch (err) {

        console.error("Get Courses Error:", err);

        res.status(500).json({
            success: false,
            message: "Failed to load courses"
        });

    }
};


// =====================================================
// GET SINGLE COURSE
// =====================================================

const getCourse = async (req, res) => {
    try {

        const course = await Course.findById(
            req.params.id
        );

        if (!course) {

            return res.status(404).json({
                success: false,
                message: "Course not found"
            });

        }

        res.status(200).json({
            success: true,
            course
        });

    } catch (err) {

        console.error("Get Course Error:", err);

        res.status(500).json({
            success: false,
            message: "Failed to load course"
        });

    }
};


// =====================================================
// ADD COURSE
// =====================================================

const addCourse = async (req, res) => {
    try {

        const {
            courseCode,
            courseName,
            programme,
            department,
            duration,
            semester,
            credits,
            description,
            status
        } = req.body;


        if (
            !courseCode ||
            !courseName ||
            !programme ||
            !department
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Course code, name, programme and department are required."
            });

        }


        const existingCourse =
            await Course.findOne({
                courseCode
            });

        if (existingCourse) {

            return res.status(409).json({
                success: false,
                message:
                    "Course code already exists."
            });

        }


        const course = await Course.create({

            courseCode,
            courseName,
            programme,
            department,
            duration,
            semester,
            credits,
            description,
            status

        });


        res.status(201).json({

            success: true,

            message:
                "Course added successfully.",

            course

        });

    } catch (err) {

        console.error("Add Course Error:", err);

        res.status(500).json({
            success: false,
            message: "Failed to add course"
        });

    }
};


// =====================================================
// UPDATE COURSE
// =====================================================

const updateCourse = async (req, res) => {
    try {

        const course =
            await Course.findById(
                req.params.id
            );

        if (!course) {

            return res.status(404).json({
                success: false,
                message: "Course not found"
            });

        }


        const allowedFields = [

            "courseCode",
            "courseName",
            "programme",
            "department",
            "duration",
            "semester",
            "credits",
            "description",
            "status"

        ];


        allowedFields.forEach((field) => {

            if (
                req.body[field] !== undefined
            ) {

                course[field] =
                    req.body[field];

            }

        });


        await course.save();


        res.status(200).json({

            success: true,

            message:
                "Course updated successfully.",

            course

        });

    } catch (err) {

        console.error(
            "Update Course Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to update course"

        });

    }
};


// =====================================================
// DELETE COURSE
// =====================================================

const deleteCourse = async (req, res) => {
    try {

        const course =
            await Course.findById(
                req.params.id
            );

        if (!course) {

            return res.status(404).json({
                success: false,
                message: "Course not found"
            });

        }


        await Course.findByIdAndDelete(
            req.params.id
        );


        res.status(200).json({

            success: true,

            message:
                "Course deleted successfully."

        });

    } catch (err) {

        console.error(
            "Delete Course Error:",
            err
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to delete course"

        });

    }
};


module.exports = {

    getCourses,
    getCourse,
    addCourse,
    updateCourse,
    deleteCourse

};