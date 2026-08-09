const Fee = require("../models/Fee");


// =====================================================
// GET ALL FEES
// =====================================================

exports.getFees = async (req, res) => {

    try {

        const fees = await Fee.find()
            .sort({ createdAt: -1 });

        res.status(200).json({

            success: true,

            fees

        });

    } catch (error) {

        console.error(
            "Get Fees Error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to fetch fee records."

        });

    }

};


// =====================================================
// GET SINGLE FEE
// =====================================================

exports.getFeeById = async (req, res) => {

    try {

        const fee =
            await Fee.findById(
                req.params.id
            );


        if (!fee) {

            return res.status(404).json({

                success: false,

                message:
                    "Fee record not found."

            });

        }


        res.status(200).json({

            success: true,

            fee

        });

    } catch (error) {

        console.error(
            "Get Fee Error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to fetch fee record."

        });

    }

};


// =====================================================
// ADD FEE
// =====================================================

exports.addFee = async (req, res) => {

    try {

        const {

            studentId,
            studentName,
            course,
            semester,
            feeType,
            totalAmount,
            paidAmount,
            paymentDate,
            transactionId,
            remarks

        } = req.body;


        // ---------------------------------------------
        // REQUIRED FIELDS
        // ---------------------------------------------

        if (
            !studentId ||
            !studentName ||
            !course ||
            !semester ||
            !feeType ||
            totalAmount === undefined
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Please fill all required fields."

            });

        }


        const total =
            Number(totalAmount);


        const paid =
            Number(paidAmount || 0);


        // ---------------------------------------------
        // VALIDATION
        // ---------------------------------------------

        if (
            Number.isNaN(total) ||
            total <= 0
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Total amount must be greater than 0."

            });

        }


        if (
            Number.isNaN(paid) ||
            paid < 0
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Paid amount cannot be negative."

            });

        }


        if (paid > total) {

            return res.status(400).json({

                success: false,

                message:
                    "Paid amount cannot exceed total amount."

            });

        }


        // ---------------------------------------------
        // CALCULATE DUE
        // ---------------------------------------------

        const due =
            total - paid;


        let status =
            "Pending";


        if (paid === total) {

            status = "Paid";

        } else if (paid > 0) {

            status = "Partial";

        }


        // ---------------------------------------------
        // CREATE FEE
        // ---------------------------------------------

        const fee =
            await Fee.create({

                studentId:
                    studentId.trim(),

                studentName:
                    studentName.trim(),

                course:
                    course.trim(),

                semester:
                    semester.trim(),

                feeType:
                    feeType.trim(),

                totalAmount:
                    total,

                paidAmount:
                    paid,

                dueAmount:
                    due,

                status,

                paymentDate,

                transactionId:
                    transactionId?.trim(),

                remarks:
                    remarks?.trim()

            });


        res.status(201).json({

            success: true,

            message:
                "Fee record added successfully.",

            fee

        });

    } catch (error) {

        console.error(
            "Add Fee Error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to add fee record."

        });

    }

};


// =====================================================
// UPDATE FEE
// =====================================================

exports.updateFee = async (req, res) => {

    try {

        const fee =
            await Fee.findById(
                req.params.id
            );


        if (!fee) {

            return res.status(404).json({

                success: false,

                message:
                    "Fee record not found."

            });

        }


        const {

            studentId,
            studentName,
            course,
            semester,
            feeType,
            totalAmount,
            paidAmount,
            paymentDate,
            transactionId,
            remarks

        } = req.body;


        const total =
            Number(
                totalAmount ??
                fee.totalAmount
            );


        const paid =
            Number(
                paidAmount ??
                fee.paidAmount
            );


        if (
            Number.isNaN(total) ||
            total <= 0
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Total amount must be greater than 0."

            });

        }


        if (
            Number.isNaN(paid) ||
            paid < 0
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Paid amount cannot be negative."

            });

        }


        if (paid > total) {

            return res.status(400).json({

                success: false,

                message:
                    "Paid amount cannot exceed total amount."

            });

        }


        const due =
            total - paid;


        let status =
            "Pending";


        if (paid === total) {

            status = "Paid";

        } else if (paid > 0) {

            status = "Partial";

        }


        fee.studentId =
            studentId?.trim() ??
            fee.studentId;

        fee.studentName =
            studentName?.trim() ??
            fee.studentName;

        fee.course =
            course?.trim() ??
            fee.course;

        fee.semester =
            semester?.trim() ??
            fee.semester;

        fee.feeType =
            feeType?.trim() ??
            fee.feeType;

        fee.totalAmount =
            total;

        fee.paidAmount =
            paid;

        fee.dueAmount =
            due;

        fee.status =
            status;

        fee.paymentDate =
            paymentDate ??
            fee.paymentDate;

        fee.transactionId =
            transactionId?.trim() ??
            fee.transactionId;

        fee.remarks =
            remarks?.trim() ??
            fee.remarks;


        await fee.save();


        res.status(200).json({

            success: true,

            message:
                "Fee record updated successfully.",

            fee

        });

    } catch (error) {

        console.error(
            "Update Fee Error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to update fee record."

        });

    }

};


// =====================================================
// DELETE FEE
// =====================================================

exports.deleteFee = async (req, res) => {

    try {

        const fee =
            await Fee.findByIdAndDelete(
                req.params.id
            );


        if (!fee) {

            return res.status(404).json({

                success: false,

                message:
                    "Fee record not found."

            });

        }


        res.status(200).json({

            success: true,

            message:
                "Fee record deleted successfully."

        });

    } catch (error) {

        console.error(
            "Delete Fee Error:",
            error
        );

        res.status(500).json({

            success: false,

            message:
                "Failed to delete fee record."

        });

    }

};