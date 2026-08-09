const mongoose = require("mongoose");

const semesterSchema = new mongoose.Schema(
    {
        semester: {
            type: String,
            required: true,
            trim: true
        },

        academicYear: {
            type: String,
            required: true,
            trim: true
        },

        startDate: {
            type: Date,
            required: true
        },

        endDate: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Semester",
    semesterSchema
);