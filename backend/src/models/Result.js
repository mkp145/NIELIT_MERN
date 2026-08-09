const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema(
    {
        studentId: {
            type: String,
            required: [true, "Student ID is required"],
            trim: true,
            minlength: [3, "Invalid Student ID"],
            validate: {
                validator: function (value) {
                    return value !== "-1";
                },
                message: "Invalid Student ID"
            }
        },

        studentName: {
            type: String,
            required: [true, "Student name is required"],
            trim: true,
            minlength: [2, "Invalid student name"],
            validate: {
                validator: function (value) {
                    return value !== "-1";
                },
                message: "Invalid student name"
            }
        },

        course: {
            type: String,
            required: [true, "Course is required"],
            trim: true,
            minlength: [2, "Invalid course"],
            validate: {
                validator: function (value) {
                    return value !== "-1";
                },
                message: "Invalid course"
            }
        },

        semester: {
            type: Number,
            required: [true, "Semester is required"],
            min: [1, "Semester must be at least 1"],
            max: [8, "Semester cannot be greater than 8"]
        },

        subject: {
            type: String,
            required: [true, "Subject is required"],
            trim: true,
            minlength: [2, "Invalid subject"],
            validate: {
                validator: function (value) {
                    return value !== "-1";
                },
                message: "Invalid subject"
            }
        },

        subjectCode: {
            type: String,
            trim: true,
            default: "",
            validate: {
                validator: function (value) {
                    return value === "" || value !== "-1";
                },
                message: "Invalid subject code"
            }
        },

        marksObtained: {
            type: Number,
            required: [true, "Marks obtained is required"],
            min: [0, "Marks cannot be negative"]
        },

        maxMarks: {
            type: Number,
            required: [true, "Maximum marks is required"],
            min: [1, "Maximum marks must be greater than 0"]
        },

        percentage: {
            type: Number,
            required: true,
            min: [0, "Percentage cannot be below 0"],
            max: [100, "Percentage cannot exceed 100"]
        },

        status: {
            type: String,
            enum: {
                values: ["pass", "fail"],
                message: "Status must be pass or fail"
            },
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Result",
    resultSchema
);