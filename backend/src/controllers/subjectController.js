const Subject = require("../models/subjectModel");


// =====================================================
// VALIDATION HELPERS
// =====================================================

// Subject Code
// Examples:
// CS101
// AI-201
// CSE301
const validateSubjectCode = (value) => {

    const regex =
        /^[A-Za-z]{2,6}[A-Za-z0-9-]{1,10}$/;

    return regex.test(
        String(value).trim()
    );

};


// Subject / Course / Department
// Allows:
// letters
// numbers
// spaces
// &
// ( )
// .
// ,
// +
// /
// -
const validateText = (value) => {

    const regex =
        /^[A-Za-z0-9\s&().,/+-]+$/;

    return regex.test(
        String(value).trim()
    );

};


// Names must start with a letter
// Prevents values such as:
// "as"
// "@@@"
// "-1"
// "123"
const validateName = (value) => {

    const regex =
        /^[A-Za-z][A-Za-z0-9\s&().,/+-]{2,99}$/;

    return regex.test(
        String(value).trim()
    );

};


const validateCourse = (value) => {
    const regex =
        /^[A-Za-z0-9\s&().,/+-]+$/;

    return regex.test(
        String(value).trim()
    );
};

// Semester
const validateSemester = (value) => {

    const semester =
        Number(value);

    return (
        Number.isInteger(semester) &&
        semester >= 1 &&
        semester <= 8
    );

};


// Credits
const validateCredits = (value) => {

    const credits =
        Number(value);

    return (
        Number.isInteger(credits) &&
        credits >= 1 &&
        credits <= 10
    );

};


// Description
const validateDescription = (value) => {

    if (
        value === undefined ||
        value === null ||
        String(value).trim() === ""
    ) {

        return true;

    }


    const regex =
        /^[A-Za-z0-9\s&().,/+:'"-]+$/;

    return regex.test(
        String(value).trim()
    );

};


// =====================================================
// ADD SUBJECT
// =====================================================

const addSubject = async (req, res) => {

    try {

        const {
            subjectCode,
            subjectName,
            course,
            department,
            semester,
            credits,
            subjectType,
            description,
            status
        } = req.body;


        // =================================================
        // REQUIRED FIELDS
        // =================================================

        if (
            !subjectCode ||
            !subjectName ||
            !course ||
            !department ||
            semester === undefined ||
            semester === "" ||
            credits === undefined ||
            credits === ""
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Please fill all required fields."

            });

        }


        // =================================================
        // SUBJECT CODE VALIDATION
        // =================================================

        if (
            !validateSubjectCode(
                subjectCode
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid subject code. Example: CS101 or AI-201."

            });

        }


        // =================================================
        // SUBJECT NAME VALIDATION
        // =================================================

        if (
            !validateName(
                subjectName
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid subject name."

            });

        }


        // =================================================
        // DEPARTMENT VALIDATION
        // =================================================

        if (
            !validateName(
                department
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid department name."

            });

        }


        // =================================================
        // SEMESTER VALIDATION
        // =================================================

        if (
            !validateSemester(
                semester
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Semester must be a whole number between 1 and 8."

            });

        }


        // =================================================
        // CREDITS VALIDATION
        // =================================================

        if (
            !validateCredits(
                credits
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Credits must be a whole number between 1 and 10."

            });

        }


        // =================================================
        // DESCRIPTION VALIDATION
        // =================================================

        if (
            !validateDescription(
                description
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Description contains invalid characters."

            });

        }


        // =================================================
        // SUBJECT TYPE VALIDATION
        // =================================================

        const allowedTypes = [

            "Theory",
            "Practical",
            "Lab",
            "Project",
            "Elective"

        ];


        if (
            subjectType &&
            !allowedTypes.includes(
                subjectType
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid subject type."

            });

        }


        // =================================================
        // STATUS VALIDATION
        // =================================================

        const allowedStatus = [

            "active",
            "inactive"

        ];


        if (
            status &&
            !allowedStatus.includes(
                status
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid subject status."

            });

        }


        // =================================================
        // CHECK DUPLICATE SUBJECT CODE
        // =================================================

        const existingSubject =
            await Subject.findOne({

                subjectCode:
                    subjectCode
                        .trim()
                        .toUpperCase()

            });


        if (existingSubject) {

            return res.status(400).json({

                success: false,

                message:
                    "Subject code already exists."

            });

        }


        // =================================================
        // CREATE SUBJECT
        // =================================================

        const subject =
            await Subject.create({

                subjectCode:
                    subjectCode
                        .trim()
                        .toUpperCase(),

                subjectName:
                    subjectName.trim(),

                course:
                    course.trim(),

                department:
                    department.trim(),

                semester:
                    Number(semester),

                credits:
                    Number(credits),

                subjectType:
                    subjectType ||
                    "Theory",

                description:
                    description
                        ? description.trim()
                        : "",

                status:
                    status ||
                    "active"

            });


        // =================================================
        // RESPONSE
        // =================================================

        return res.status(201).json({

            success: true,

            message:
                "Subject added successfully.",

            subject

        });


    } catch (err) {

        console.error(
            "Add Subject Error:",
            err
        );


        // Duplicate MongoDB key
        if (
            err.code === 11000
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Subject code already exists."

            });

        }


        return res.status(500).json({

            success: false,

            message:
                "Failed to add subject."

        });

    }

};


// =====================================================
// GET ALL SUBJECTS
// =====================================================

const getSubjects = async (req, res) => {

    try {

        const subjects =
            await Subject.find()
                .sort({
                    createdAt: -1
                });


        return res.status(200).json({

            success: true,

            subjects

        });


    } catch (err) {

        console.error(
            "Get Subjects Error:",
            err
        );


        return res.status(500).json({

            success: false,

            message:
                "Failed to load subjects."

        });

    }

};


// =====================================================
// GET SINGLE SUBJECT
// =====================================================

const getSubject = async (req, res) => {

    try {

        const subject =
            await Subject.findById(
                req.params.subjectId
            );


        if (!subject) {

            return res.status(404).json({

                success: false,

                message:
                    "Subject not found."

            });

        }


        return res.status(200).json({

            success: true,

            subject

        });


    } catch (err) {

        console.error(
            "Get Subject Error:",
            err
        );


        return res.status(500).json({

            success: false,

            message:
                "Failed to load subject."

        });

    }

};


// =====================================================
// UPDATE SUBJECT
// =====================================================

const updateSubject = async (req, res) => {

    try {

        const subject =
            await Subject.findById(
                req.params.subjectId
            );


        if (!subject) {

            return res.status(404).json({

                success: false,

                message:
                    "Subject not found."

            });

        }


        const {
            subjectCode,
            subjectName,
            course,
            department,
            semester,
            credits,
            subjectType,
            description,
            status
        } = req.body;


        // =================================================
        // VALIDATE ONLY PROVIDED FIELDS
        // =================================================

        if (
            subjectCode !== undefined &&
            !validateSubjectCode(
                subjectCode
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid subject code."

            });

        }


        if (
            subjectName !== undefined &&
            !validateName(
                subjectName
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid subject name."

            });

        }


        if (
            course !== undefined &&
            !validateName(
                course
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid course name."

            });

        }


        if (
            department !== undefined &&
            !validateName(
                department
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid department name."

            });

        }


        if (
            semester !== undefined &&
            !validateSemester(
                semester
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Semester must be between 1 and 8."

            });

        }


        if (
            credits !== undefined &&
            !validateCredits(
                credits
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Credits must be between 1 and 10."

            });

        }


        if (
            description !== undefined &&
            !validateDescription(
                description
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Description contains invalid characters."

            });

        }


        // =================================================
        // SUBJECT TYPE
        // =================================================

        const allowedTypes = [

            "Theory",
            "Practical",
            "Lab",
            "Project",
            "Elective"

        ];


        if (
            subjectType !== undefined &&
            !allowedTypes.includes(
                subjectType
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid subject type."

            });

        }


        // =================================================
        // STATUS
        // =================================================

        const allowedStatus = [

            "active",
            "inactive"

        ];


        if (
            status !== undefined &&
            !allowedStatus.includes(
                status
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid status."

            });

        }


        // =================================================
        // CHECK DUPLICATE CODE
        // =================================================

        if (
            subjectCode !== undefined
        ) {

            const existingSubject =
                await Subject.findOne({

                    subjectCode:
                        subjectCode
                            .trim()
                            .toUpperCase(),

                    _id: {
                        $ne:
                            req.params.subjectId
                    }

                });


            if (existingSubject) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Subject code already exists."

                });

            }

        }


        // =================================================
        // UPDATE
        // =================================================

        if (
            subjectCode !== undefined
        ) {

            subject.subjectCode =
                subjectCode
                    .trim()
                    .toUpperCase();

        }


        if (
            subjectName !== undefined
        ) {

            subject.subjectName =
                subjectName.trim();

        }


        if (
            course !== undefined
        ) {

            subject.course =
                course.trim();

        }


        if (
            department !== undefined
        ) {

            subject.department =
                department.trim();

        }


        if (
            semester !== undefined
        ) {

            subject.semester =
                Number(semester);

        }


        if (
            credits !== undefined
        ) {

            subject.credits =
                Number(credits);

        }


        if (
            subjectType !== undefined
        ) {

            subject.subjectType =
                subjectType;

        }


        if (
            description !== undefined
        ) {

            subject.description =
                description.trim();

        }


        if (
            status !== undefined
        ) {

            subject.status =
                status;

        }


        await subject.save();


        return res.status(200).json({

            success: true,

            message:
                "Subject updated successfully.",

            subject

        });


    } catch (err) {

        console.error(
            "Update Subject Error:",
            err
        );


        if (
            err.code === 11000
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Subject code already exists."

            });

        }


        return res.status(500).json({

            success: false,

            message:
                "Failed to update subject."

        });

    }

};


// =====================================================
// DELETE SUBJECT
// =====================================================

const deleteSubject = async (req, res) => {

    try {

        const subject =
            await Subject.findById(
                req.params.subjectId
            );


        if (!subject) {

            return res.status(404).json({

                success: false,

                message:
                    "Subject not found."

            });

        }


        await Subject.findByIdAndDelete(
            req.params.subjectId
        );


        return res.status(200).json({

            success: true,

            message:
                "Subject deleted successfully."

        });


    } catch (err) {

        console.error(
            "Delete Subject Error:",
            err
        );


        return res.status(500).json({

            success: false,

            message:
                "Failed to delete subject."

        });

    }

};


// =====================================================
// EXPORT
// =====================================================

module.exports = {

    addSubject,

    getSubjects,

    getSubject,

    updateSubject,

    deleteSubject

};