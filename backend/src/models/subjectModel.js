const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
    {
        // =========================================
        // SUBJECT INFORMATION
        // =========================================

        subjectCode: {
            type: String,
            required: true,
            trim: true,
            unique: true
        },

        subjectName: {
            type: String,
            required: true,
            trim: true
        },

        // =========================================
        // COURSE / DEPARTMENT
        // =========================================

        course: {
            type: String,
            required: true,
            trim: true
        },

        department: {
            type: String,
            required: true,
            trim: true
        },

        // =========================================
        // ACADEMIC
        // =========================================

        semester: {
            type: Number,
            required: true,
            min: 1,
            max: 8
        },

        credits: {
            type: Number,
            required: true,
            min: 1
        },

        subjectType: {
            type: String,
            enum: [
                "Theory",
                "Practical",
                "Lab",
                "Project",
                "Elective"
            ],
            default: "Theory"
        },

        // =========================================
        // DESCRIPTION
        // =========================================

        description: {
            type: String,
            default: "",
            trim: true
        },

        // =========================================
        // STATUS
        // =========================================

        status: {
            type: String,
            enum: [
                "active",
                "inactive"
            ],
            default: "active"
        },

        // =========================================
        // DATE
        // =========================================

        createdAt: {
            type: Date,
            default: Date.now
        }
    }
);

module.exports = mongoose.model(
    "Subject",
    subjectSchema
);