// =====================================================
// REPORT CONTROLLER
// =====================================================

const Student = require("../models/studentModel.js");
const Teacher = require("../models/teacherModel.js");
const Course = require("../models/courseModel.js");
const Result = require("../models/Result.js");
const Fee = require("../models/Fee.js");


// =====================================================
// GET ADMIN REPORT
// =====================================================

const getAdminReport = async (req, res) => {

    try {

        // =================================================
        // STUDENTS
        // =================================================

        const students =
            await Student.countDocuments();


        // =================================================
        // TEACHERS
        // =================================================

        const teachers =
            await Teacher.countDocuments();


        // =================================================
        // COURSES
        // =================================================

        const courses =
            await Course.countDocuments();


        // =================================================
        // RESULTS
        // =================================================

        let passed = 0;
        let failed = 0;

        try {

            const results =
                await Result.find();

            results.forEach((result) => {

                const status =
                    String(
                        result.status || ""
                    ).toLowerCase().trim();


                if (
                    status === "pass" ||
                    status === "passed"
                ) {

                    passed++;

                }

                else if (
                    status === "fail" ||
                    status === "failed"
                ) {

                    failed++;

                }

            });

        }

        catch (error) {

            console.log(
                "Result report error:",
                error.message
            );

        }


        // =================================================
        // FEES
        // =================================================

        let feesCollected = 0;
        let pendingFees = 0;

        try {

            const fees =
                await Fee.find();

            fees.forEach((fee) => {

                const total =
                    Number(
                        fee.totalAmount
                    ) || 0;


                const paid =
                    Number(
                        fee.paidAmount
                    ) || 0;


                feesCollected += paid;


                if (total > paid) {

                    pendingFees +=
                        total - paid;

                }

            });

        }

        catch (error) {

            console.log(
                "Fee report error:",
                error.message
            );

        }


        // =================================================
        // RESPONSE
        // =================================================

        return res.status(200).json({

            success: true,

            report: {

                students,

                teachers,

                courses,

                attendance: 0,

                passed,

                failed,

                feesCollected,

                pendingFees

            }

        });

    }

    catch (error) {

        console.error(
            "Admin Report Error:",
            error
        );


        return res.status(500).json({

            success: false,

            message:
                "Failed to generate admin report.",

            error:
                error.message

        });

    }

};


// =====================================================
// EXPORT
// =====================================================

module.exports = {

    getAdminReport

};