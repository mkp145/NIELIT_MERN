const Student = require("../models/studentModel");

const getStudent = async (req, res) => {
    try {

        const student = await Student.findOne({
            userId: req.params.userId
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

module.exports = {
    getStudent
};