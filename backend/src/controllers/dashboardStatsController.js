const Student = require("../models/studentModel");
const Notice = require("../models/noticeModel");
const Assignment = require("../models/assignmentModel");

const getTeacherStats = async (req, res) => {

    try {

        const teacherId = req.params.teacherId;

        const students = await Student.countDocuments();

        const notices = await Notice.countDocuments({
            teacherId
        });

        const assignments = await Assignment.countDocuments({
            teacherId
        });

        // Change this later if you store subjects in DB
        const subjects = 4;

        res.json({
            success: true,
            students,
            subjects,
            notices,
            assignments
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

module.exports = {
    getTeacherStats
};