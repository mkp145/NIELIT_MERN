const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema({

    teacherId: {
        type: String,
        required: true
    },

    teacherName: {
        type: String,
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    semester: {
        type: Number,
        required: true
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        default: ""
    },

    fileName: {
        type: String,
        required: true
    },

    fileUrl: {
        type: String,
        required: true
    },

    publicId: {
        type: String,
        required: true
    },

    uploadDate: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("assignments", assignmentSchema);