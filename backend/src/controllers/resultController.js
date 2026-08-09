const Result = require("../models/Result");


// =====================================================
// GET ALL RESULTS
// GET /api/results
// =====================================================

const getResults = async (req, res) => {

    try {

        const results = await Result.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            results
        });

    } catch (error) {

        console.error(
            "Get Results Error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Failed to fetch results."
        });

    }

};


// =====================================================
// GET SINGLE RESULT
// GET /api/results/:id
// =====================================================

const getResult = async (req, res) => {

    try {

        const { id } = req.params;


        // Validate MongoDB ID

        if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {

            return res.status(400).json({
                success: false,
                message: "Invalid result ID."
            });

        }


        const result =
            await Result.findById(id);


        if (!result) {

            return res.status(404).json({
                success: false,
                message: "Result not found."
            });

        }


        res.status(200).json({
            success: true,
            result
        });

    } catch (error) {

        console.error(
            "Get Result Error:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Failed to fetch result."
        });

    }

};


// =====================================================
// ADD RESULT
// POST /api/results
// =====================================================

const addResult = async (req, res) => {

    try {

        const {
            studentId,
            studentName,
            course,
            semester,
            subject,
            subjectCode,
            marksObtained,
            maxMarks
        } = req.body;


        // =================================================
        // REQUIRED FIELD VALIDATION
        // =================================================

        if (
            studentId === undefined ||
            studentId === null ||
            !String(studentId).trim()
        ) {

            return res.status(400).json({
                success: false,
                message: "Student ID is required."
            });

        }


        if (
            studentName === undefined ||
            studentName === null ||
            !String(studentName).trim()
        ) {

            return res.status(400).json({
                success: false,
                message: "Student name is required."
            });

        }


        if (
            course === undefined ||
            course === null ||
            !String(course).trim()
        ) {

            return res.status(400).json({
                success: false,
                message: "Course is required."
            });

        }


        if (
            semester === undefined ||
            semester === null ||
            semester === ""
        ) {

            return res.status(400).json({
                success: false,
                message: "Semester is required."
            });

        }


        if (
            subject === undefined ||
            subject === null ||
            !String(subject).trim()
        ) {

            return res.status(400).json({
                success: false,
                message: "Subject is required."
            });

        }


        if (
            marksObtained === undefined ||
            marksObtained === null ||
            marksObtained === ""
        ) {

            return res.status(400).json({
                success: false,
                message: "Marks obtained is required."
            });

        }


        if (
            maxMarks === undefined ||
            maxMarks === null ||
            maxMarks === ""
        ) {

            return res.status(400).json({
                success: false,
                message: "Maximum marks is required."
            });

        }


        // =================================================
        // CLEAN TEXT VALUES
        // =================================================

        const cleanStudentId =
            String(studentId).trim();

        const cleanStudentName =
            String(studentName).trim();

        const cleanCourse =
            String(course).trim();

        const cleanSubject =
            String(subject).trim();

        const cleanSubjectCode =
            subjectCode !== undefined &&
                subjectCode !== null
                ? String(subjectCode).trim()
                : "";


        // =================================================
        // INVALID PLACEHOLDER VALIDATION
        // =================================================

        const invalidValues = [
            "-1",
            "undefined",
            "null",
            "none",
            "n/a"
        ];


        if (
            invalidValues.includes(
                cleanStudentId.toLowerCase()
            )
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid Student ID."
            });

        }


        if (
            invalidValues.includes(
                cleanStudentName.toLowerCase()
            )
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid student name."
            });

        }


        if (
            invalidValues.includes(
                cleanCourse.toLowerCase()
            )
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid course."
            });

        }


        if (
            invalidValues.includes(
                cleanSubject.toLowerCase()
            )
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid subject."
            });

        }


        if (
            cleanSubjectCode &&
            invalidValues.includes(
                cleanSubjectCode.toLowerCase()
            )
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid subject code."
            });

        }


        // =================================================
        // STUDENT ID VALIDATION
        // =================================================

        if (cleanStudentId.length < 3) {

            return res.status(400).json({
                success: false,
                message: "Student ID is too short."
            });

        }


        // =================================================
        // NAME VALIDATION
        // =================================================

        if (cleanStudentName.length < 2) {

            return res.status(400).json({
                success: false,
                message: "Student name is invalid."
            });

        }


        // =================================================
        // COURSE VALIDATION
        // =================================================

        if (cleanCourse.length < 2) {

            return res.status(400).json({
                success: false,
                message: "Course is invalid."
            });

        }


        // =================================================
        // SUBJECT VALIDATION
        // =================================================

        if (cleanSubject.length < 2) {

            return res.status(400).json({
                success: false,
                message: "Subject is invalid."
            });

        }


        // =================================================
        // CONVERT NUMBERS
        // =================================================

        const semesterNumber =
            Number(semester);

        const obtained =
            Number(marksObtained);

        const maximum =
            Number(maxMarks);


        // =================================================
        // SEMESTER VALIDATION
        // =================================================

        if (
            !Number.isFinite(
                semesterNumber
            )
        ) {

            return res.status(400).json({
                success: false,
                message: "Semester must be a valid number."
            });

        }


        if (
            semesterNumber < 1 ||
            semesterNumber > 8
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Semester must be between 1 and 8."
            });

        }


        // =================================================
        // MARKS NUMBER VALIDATION
        // =================================================

        if (
            !Number.isFinite(obtained)
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Marks obtained must be a valid number."
            });

        }


        if (
            !Number.isFinite(maximum)
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Maximum marks must be a valid number."
            });

        }


        // =================================================
        // MAXIMUM MARKS VALIDATION
        // =================================================

        if (maximum <= 0) {

            return res.status(400).json({
                success: false,
                message:
                    "Maximum marks must be greater than 0."
            });

        }


        // =================================================
        // OBTAINED MARKS VALIDATION
        // =================================================

        if (obtained < 0) {

            return res.status(400).json({
                success: false,
                message:
                    "Marks obtained cannot be negative."
            });

        }


        if (obtained > maximum) {

            return res.status(400).json({
                success: false,
                message:
                    `Marks obtained cannot be greater than ${maximum}.`
            });

        }


        // =================================================
        // CALCULATE PERCENTAGE
        // =================================================

        const percentage =
            Number(
                (
                    (obtained / maximum) *
                    100
                ).toFixed(2)
            );


        // =================================================
        // CALCULATE STATUS
        // =================================================

        const status =
            percentage >= 40
                ? "pass"
                : "fail";


        // =================================================
        // CREATE RESULT
        // =================================================

        const result =
            new Result({

                studentId:
                    cleanStudentId,

                studentName:
                    cleanStudentName,

                course:
                    cleanCourse,

                semester:
                    semesterNumber,

                subject:
                    cleanSubject,

                subjectCode:
                    cleanSubjectCode,

                marksObtained:
                    obtained,

                maxMarks:
                    maximum,

                percentage,

                status

            });


        // =================================================
        // SAVE
        // =================================================

        await result.save();


        // =================================================
        // RESPONSE
        // =================================================

        res.status(201).json({

            success: true,

            message:
                "Result added successfully.",

            result

        });

    } catch (error) {

        console.error(
            "Add Result Error:",
            error
        );


        // MONGOOSE VALIDATION ERROR

        if (
            error.name ===
            "ValidationError"
        ) {

            const messages =
                Object.values(
                    error.errors
                ).map(
                    err => err.message
                );


            return res.status(400).json({

                success: false,

                message:
                    messages.join(", ")

            });

        }


        res.status(500).json({

            success: false,

            message:
                "Failed to add result."

        });

    }

};


// =====================================================
// UPDATE RESULT
// PUT /api/results/:id
// =====================================================

const updateResult = async (req, res) => {

    try {

        const { id } = req.params;


        // =================================================
        // ID VALIDATION
        // =================================================

        if (
            !id ||
            !/^[0-9a-fA-F]{24}$/.test(id)
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid result ID."
            });

        }


        // =================================================
        // FIND RESULT
        // =================================================

        const result =
            await Result.findById(id);


        if (!result) {

            return res.status(404).json({
                success: false,
                message: "Result not found."
            });

        }


        const {
            studentId,
            studentName,
            course,
            semester,
            subject,
            subjectCode,
            marksObtained,
            maxMarks
        } = req.body;


        // =================================================
        // INVALID PLACEHOLDER VALUES
        // =================================================

        const invalidValues = [
            "-1",
            "undefined",
            "null",
            "none",
            "n/a"
        ];


        // =================================================
        // STUDENT ID
        // =================================================

        if (
            studentId !== undefined
        ) {

            const value =
                String(
                    studentId
                ).trim();


            if (
                !value ||
                invalidValues.includes(
                    value.toLowerCase()
                )
            ) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Invalid Student ID."
                });

            }


            if (value.length < 3) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Student ID is too short."
                });

            }


            result.studentId =
                value;

        }


        // =================================================
        // STUDENT NAME
        // =================================================

        if (
            studentName !== undefined
        ) {

            const value =
                String(
                    studentName
                ).trim();


            if (
                !value ||
                invalidValues.includes(
                    value.toLowerCase()
                )
            ) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Invalid student name."
                });

            }


            if (value.length < 2) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Student name is too short."
                });

            }


            result.studentName =
                value;

        }


        // =================================================
        // COURSE
        // =================================================

        if (
            course !== undefined
        ) {

            const value =
                String(
                    course
                ).trim();


            if (
                !value ||
                invalidValues.includes(
                    value.toLowerCase()
                )
            ) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Invalid course."
                });

            }


            result.course =
                value;

        }


        // =================================================
        // SEMESTER
        // =================================================

        if (
            semester !== undefined
        ) {

            const semesterNumber =
                Number(semester);


            if (
                !Number.isFinite(
                    semesterNumber
                ) ||
                semesterNumber < 1 ||
                semesterNumber > 8
            ) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Semester must be between 1 and 8."
                });

            }


            result.semester =
                semesterNumber;

        }


        // =================================================
        // SUBJECT
        // =================================================

        if (
            subject !== undefined
        ) {

            const value =
                String(
                    subject
                ).trim();


            if (
                !value ||
                invalidValues.includes(
                    value.toLowerCase()
                )
            ) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Invalid subject."
                });

            }


            result.subject =
                value;

        }


        // =================================================
        // SUBJECT CODE
        // =================================================

        if (
            subjectCode !== undefined
        ) {

            const value =
                String(
                    subjectCode
                ).trim();


            if (
                value &&
                invalidValues.includes(
                    value.toLowerCase()
                )
            ) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Invalid subject code."
                });

            }


            result.subjectCode =
                value;

        }


        // =================================================
        // MARKS
        // =================================================

        if (
            marksObtained !== undefined ||
            maxMarks !== undefined
        ) {

            const obtained =
                Number(
                    marksObtained !== undefined
                        ? marksObtained
                        : result.marksObtained
                );


            const maximum =
                Number(
                    maxMarks !== undefined
                        ? maxMarks
                        : result.maxMarks
                );


            if (
                !Number.isFinite(
                    obtained
                )
            ) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Marks obtained must be a valid number."
                });

            }


            if (
                !Number.isFinite(
                    maximum
                )
            ) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Maximum marks must be a valid number."
                });

            }


            if (maximum <= 0) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Maximum marks must be greater than 0."
                });

            }


            if (obtained < 0) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Marks obtained cannot be negative."
                });

            }


            if (obtained > maximum) {

                return res.status(400).json({
                    success: false,
                    message:
                        `Marks obtained cannot be greater than ${maximum}.`
                });

            }


            // =================================================
            // RECALCULATE
            // =================================================

            const percentage =
                Number(
                    (
                        (obtained / maximum) *
                        100
                    ).toFixed(2)
                );


            const status =
                percentage >= 40
                    ? "pass"
                    : "fail";


            result.marksObtained =
                obtained;

            result.maxMarks =
                maximum;

            result.percentage =
                percentage;

            result.status =
                status;

        }


        // =================================================
        // SAVE
        // =================================================

        await result.save();


        // =================================================
        // RESPONSE
        // =================================================

        res.status(200).json({

            success: true,

            message:
                "Result updated successfully.",

            result

        });

    } catch (error) {

        console.error(
            "Update Result Error:",
            error
        );


        if (
            error.name ===
            "ValidationError"
        ) {

            const messages =
                Object.values(
                    error.errors
                ).map(
                    err => err.message
                );


            return res.status(400).json({

                success: false,

                message:
                    messages.join(", ")

            });

        }


        res.status(500).json({

            success: false,

            message:
                "Failed to update result."

        });

    }

};


// =====================================================
// DELETE RESULT
// DELETE /api/results/:id
// =====================================================

const deleteResult = async (req, res) => {

    try {

        const { id } = req.params;


        // =================================================
        // ID VALIDATION
        // =================================================

        if (
            !id ||
            !/^[0-9a-fA-F]{24}$/.test(id)
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Invalid result ID."
            });

        }


        // =================================================
        // FIND RESULT
        // =================================================

        const result =
            await Result.findById(id);


        if (!result) {

            return res.status(404).json({
                success: false,
                message:
                    "Result not found."
            });

        }


        // =================================================
        // DELETE
        // =================================================

        await Result.findByIdAndDelete(id);


        // =================================================
        // RESPONSE
        // =================================================

        res.status(200).json({

            success: true,

            message:
                "Result deleted successfully."

        });

    } catch (error) {

        console.error(
            "Delete Result Error:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Failed to delete result."

        });

    }

};


// =====================================================
// EXPORT
// =====================================================

module.exports = {

    getResults,

    getResult,

    addResult,

    updateResult,

    deleteResult

};