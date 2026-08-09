const express = require("express");
const router = express.Router();

const Semester = require("../models/Semester");


// =====================================================
// GET ALL SEMESTERS
// =====================================================

router.get("/", async (req, res) => {

    try {

        const semesters = await Semester.find()
            .sort({
                createdAt: -1
            });

        res.json({
            success: true,
            semesters
        });

    } catch (error) {

        console.error(
            "Get Semesters Error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Failed to fetch semesters."
        });

    }

});


// =====================================================
// GET SINGLE SEMESTER
// =====================================================

router.get("/:id", async (req, res) => {

    try {

        const semester =
            await Semester.findById(
                req.params.id
            );

        if (!semester) {

            return res.status(404).json({
                success: false,
                message: "Semester not found."
            });

        }

        res.json({
            success: true,
            semester
        });

    } catch (error) {

        console.error(
            "Get Semester Error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Failed to fetch semester."
        });

    }

});


// =====================================================
// ADD SEMESTER
// =====================================================

router.post("/", async (req, res) => {

    try {

        const {
            semester,
            academicYear,
            startDate,
            endDate,
            status
        } = req.body;


        // Required validation

        if (
            !semester ||
            !academicYear ||
            !startDate ||
            !endDate
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Please fill all required fields."

            });

        }


        // Date validation

        if (
            new Date(endDate) <=
            new Date(startDate)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "End date must be after start date."

            });

        }


        // Check duplicate semester

        const existingSemester =
            await Semester.findOne({
                semester,
                academicYear
            });


        if (existingSemester) {

            return res.status(400).json({

                success: false,

                message:
                    "This semester already exists for this academic year."

            });

        }


        // Create semester

        const newSemester =
            new Semester({

                semester,
                academicYear,
                startDate,
                endDate,

                status:
                    status || "active"

            });


        await newSemester.save();


        res.status(201).json({

            success: true,

            message:
                "Semester added successfully.",

            semester:
                newSemester

        });


    } catch (error) {

        console.error(
            "Add Semester Error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Server error. Failed to add semester."

        });

    }

});


// =====================================================
// DELETE SEMESTER
// =====================================================

router.delete("/:id", async (req, res) => {

    try {

        const semester =
            await Semester.findByIdAndDelete(
                req.params.id
            );


        if (!semester) {

            return res.status(404).json({

                success: false,

                message:
                    "Semester not found."

            });

        }


        res.json({

            success: true,

            message:
                "Semester deleted successfully."

        });


    } catch (error) {

        console.error(
            "Delete Semester Error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to delete semester."

        });

    }

});

// =====================================================
// UPDATE SEMESTER
// =====================================================

router.put("/:id", async (req, res) => {

    try {

        const {
            semester,
            academicYear,
            startDate,
            endDate,
            status
        } = req.body;


        if (
            !semester ||
            !academicYear ||
            !startDate ||
            !endDate
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });
        }


        // Academic year validation

        if (
            !/^\d{4}-\d{2}$/.test(
                String(academicYear).trim()
            )
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid Academic Year. Use format YYYY-YY."
            });
        }


        // Date validation

        if (
            new Date(endDate) <=
            new Date(startDate)
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "End date must be after start date."
            });
        }


        const updatedSemester =
            await Semester.findByIdAndUpdate(
                req.params.id,
                {
                    semester,
                    academicYear,
                    startDate,
                    endDate,
                    status
                },
                {
                    new: true,
                    runValidators: true
                }
            );


        if (!updatedSemester) {
            return res.status(404).json({
                success: false,
                message: "Semester not found."
            });
        }


        res.json({
            success: true,
            message:
                "Semester updated successfully.",
            semester: updatedSemester
        });


    } catch (error) {

        console.error(
            "Update Semester Error:",
            error
        );

        res.status(500).json({
            success: false,
            message:
                "Failed to update semester."
        });

    }

});

module.exports = router;