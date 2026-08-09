const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true
    },

    employeeId: {
        type: String,
        required: true,
        unique: true
    },

    fullName: {
        type: String,
        required: true
    },

    gender: String,

    dob: String,

    email: String,

    phone: String,

    department: String,

    designation: String,

    qualification: String,

    specialization: String,

    joiningDate: String,

    profileImage: {
        type: String,
        default: ""
    }
});

module.exports = mongoose.model("teachers", teacherSchema);