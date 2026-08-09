const Timetable = require("../models/timetableModel");

// =====================================================
// DAY ORDER
// =====================================================

const dayOrder = {
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
    Sunday: 7
};


// =====================================================
// GET ALL TIMETABLE
// =====================================================

const getTimetable = async (req, res) => {

    try {

        const timetable = await Timetable.find();

        // Sort Monday → Sunday
        timetable.sort((a, b) => {

            const dayA =
                dayOrder[a.day] || 99;

            const dayB =
                dayOrder[b.day] || 99;

            if (dayA !== dayB) {
                return dayA - dayB;
            }

            // Sort by time
            return String(a.time || "")
                .localeCompare(
                    String(b.time || "")
                );

        });

        res.status(200).json({

            success: true,

            timetable

        });

    } catch (error) {

        console.error(
            "Get Timetable Error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to load timetable"

        });

    }

};


// =====================================================
// GET SINGLE TIMETABLE
// =====================================================

const getTimetableEntry = async (req, res) => {

    try {

        const timetable =
            await Timetable.findById(
                req.params.id
            );

        if (!timetable) {

            return res.status(404).json({

                success: false,

                message:
                    "Timetable entry not found"

            });

        }

        res.status(200).json({

            success: true,

            timetable

        });

    } catch (error) {

        console.error(
            "Get Timetable Entry Error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to load timetable entry"

        });

    }

};


// =====================================================
// ADD TIMETABLE
// =====================================================

const addTimetable = async (req, res) => {

    try {


        const {

            day,

            time,

            subject,

            teacher,

            teacherName,

            room,

            course,

            semester

        } = req.body;


        // =================================================
        // TEACHER
        // =================================================

        // Frontend sends "teacher"
        // Database stores "teacherName"

        const finalTeacher =
            teacher?.trim() ||
            teacherName?.trim();


        // =================================================
        // VALIDATION
        // =================================================

        if (!day || !day.trim()) {

            return res.status(400).json({

                success: false,

                message:
                    "Day is required"

            });

        }


        if (!time || !time.trim()) {

            return res.status(400).json({

                success: false,

                message:
                    "Time is required"

            });

        }


        if (!subject || !subject.trim()) {

            return res.status(400).json({

                success: false,

                message:
                    "Subject is required"

            });

        }


        if (!finalTeacher) {

            return res.status(400).json({

                success: false,

                message:
                    "Teacher is required"

            });

        }


        // =================================================
        // CREATE TIMETABLE
        // =================================================

        const timetable =
            await Timetable.create({

                day:
                    day.trim(),

                time:
                    time.trim(),

                subject:
                    subject.trim(),

                teacherName:
                    finalTeacher,

                room:
                    room?.trim() || "",

                course:
                    course?.trim() || "",

                semester:
                    semester?.trim() || ""

            });


        // =================================================
        // RESPONSE
        // =================================================

        res.status(201).json({

            success: true,

            message:
                "Timetable added successfully",

            timetable

        });

    } catch (error) {

        console.error(
            "Add Timetable Error:",
            error
        );


        // Mongoose validation error

        if (
            error.name ===
            "ValidationError"
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Timetable validation failed",

                errors:
                    Object.values(
                        error.errors
                    ).map(
                        err => err.message
                    )

            });

        }


        res.status(500).json({

            success: false,

            message:
                "Failed to add timetable",

            error:
                error.message

        });

    }

};


// =====================================================
// UPDATE TIMETABLE
// =====================================================

const updateTimetable = async (req, res) => {

    try {

        const {

            day,

            time,

            subject,

            teacher,

            teacherName,

            room,

            course,

            semester

        } = req.body;


        // =================================================
        // TEACHER
        // =================================================

        const finalTeacher =
            teacher?.trim() ||
            teacherName?.trim();


        // =================================================
        // VALIDATION
        // =================================================

        if (!day || !day.trim()) {

            return res.status(400).json({

                success: false,

                message:
                    "Day is required"

            });

        }


        if (!time || !time.trim()) {

            return res.status(400).json({

                success: false,

                message:
                    "Time is required"

            });

        }


        if (!subject || !subject.trim()) {

            return res.status(400).json({

                success: false,

                message:
                    "Subject is required"

            });

        }


        if (!finalTeacher) {

            return res.status(400).json({

                success: false,

                message:
                    "Teacher is required"

            });

        }


        // =================================================
        // UPDATE
        // =================================================

        const timetable =
            await Timetable.findByIdAndUpdate(

                req.params.id,

                {

                    day:
                        day.trim(),

                    time:
                        time.trim(),

                    subject:
                        subject.trim(),

                    teacherName:
                        finalTeacher,

                    room:
                        room?.trim() || "",

                    course:
                        course?.trim() || "",

                    semester:
                        semester?.trim() || ""

                },

                {

                    new: true,

                    runValidators: true

                }

            );


        if (!timetable) {

            return res.status(404).json({

                success: false,

                message:
                    "Timetable entry not found"

            });

        }


        res.status(200).json({

            success: true,

            message:
                "Timetable updated successfully",

            timetable

        });

    } catch (error) {

        console.error(
            "Update Timetable Error:",
            error
        );


        if (
            error.name ===
            "ValidationError"
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Timetable validation failed",

                errors:
                    Object.values(
                        error.errors
                    ).map(
                        err => err.message
                    )

            });

        }


        res.status(500).json({

            success: false,

            message:
                "Failed to update timetable",

            error:
                error.message

        });

    }

};


// =====================================================
// DELETE TIMETABLE
// =====================================================

const deleteTimetable = async (req, res) => {

    try {

        const timetable =
            await Timetable.findByIdAndDelete(
                req.params.id
            );


        if (!timetable) {

            return res.status(404).json({

                success: false,

                message:
                    "Timetable entry not found"

            });

        }


        res.status(200).json({

            success: true,

            message:
                "Timetable deleted successfully"

        });

    } catch (error) {

        console.error(
            "Delete Timetable Error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Failed to delete timetable",

            error:
                error.message

        });

    }

};


// =====================================================
// EXPORT
// =====================================================

module.exports = {

    getTimetable,

    getTimetableEntry,

    addTimetable,

    updateTimetable,

    deleteTimetable

};