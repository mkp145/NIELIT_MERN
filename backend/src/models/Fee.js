const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema(
    {
        studentId: {
            type: String,
            required: true,
            trim: true
        },

        studentName: {
            type: String,
            required: true,
            trim: true
        },

        course: {
            type: String,
            required: true,
            trim: true
        },

        semester: {
            type: String,
            required: true,
            trim: true
        },

        feeType: {
            type: String,
            required: true,
            trim: true
        },

        totalAmount: {
            type: Number,
            required: true,
            min: 0
        },

        paidAmount: {
            type: Number,
            default: 0,
            min: 0
        },

        dueAmount: {
            type: Number,
            default: 0,
            min: 0
        },

        status: {
            type: String,
            enum: [
                "Paid",
                "Partial",
                "Pending"
            ],
            default: "Pending"
        },

        paymentDate: {
            type: Date
        },

        transactionId: {
            type: String,
            trim: true
        },

        remarks: {
            type: String,
            trim: true
        }
    },

    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Fee",
    feeSchema
);