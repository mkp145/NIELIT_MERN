const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema({

    // =====================================
    // CREATOR
    // =====================================

    teacherId: {
        type: String,
        default: ""
    },

    teacherName: {
        type: String,
        default: ""
    },

    createdByRole: {
        type: String,
        enum: ["teacher", "admin"],
        default: "teacher"
    },


    // =====================================
    // NOTICE
    // =====================================

    title: {
        type: String,
        required: true,
        trim: true
    },

    message: {
        type: String,
        required: true,
        trim: true
    },


    // =====================================
    // TARGET
    // =====================================

    targetAudience: {
        type: String,
        enum: [
            "all",
            "students",
            "teachers"
        ],
        default: "all"
    },


    // =====================================
    // PRIORITY
    // =====================================

    priority: {
        type: String,
        enum: [
            "normal",
            "important",
            "urgent"
        ],
        default: "normal"
    },


    // =====================================
    // DATE
    // =====================================

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model(
    "Notice",
    noticeSchema
);