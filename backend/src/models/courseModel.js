const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
    {
        courseCode: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        courseName: {
            type: String,
            required: true,
            trim: true
        },

        programme: {
            type: String,
            required: true,
            trim: true
        },

        department: {
            type: String,
            required: true,
            trim: true
        },

        duration: {
            type: String,
            default: ""
        },

        semester: {
            type: String,
            default: ""
        },

        credits: {
            type: Number,
            default: 0
        },

        description: {
            type: String,
            default: ""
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

module.exports = mongoose.model("Course", courseSchema);