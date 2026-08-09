const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true,
            unique: true
        },

        fullName: {
            type: String,
            required: true
        },

        fatherName: String,

        gender: String,

        dob: String,

        email: String,

        phone: String,

        nationality: String,

        rollNo: String,

        department: String,

        programme: String,

        semester: Number,

        profileImage: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("students", studentSchema);