const mongoose = require("mongoose");


// =====================================================
// TIMETABLE SCHEMA
// =====================================================

const timetableSchema = new mongoose.Schema({

    day: {
        type: String,
        required: true,
        trim: true
    },

    time: {
        type: String,
        required: true,
        trim: true
    },

    subject: {
        type: String,
        required: true,
        trim: true
    },

    teacherName: {
        type: String,
        required: true,
        trim: true
    },

    room: {
        type: String,
        default: "",
        trim: true
    },

    course: {
        type: String,
        default: "",
        trim: true
    },

    semester: {
        type: String,
        default: "",
        trim: true
    }

}, {
    timestamps: true
});


module.exports =
    mongoose.model(
        "Timetable",
        timetableSchema
    );