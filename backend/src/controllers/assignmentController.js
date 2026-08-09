const Assignment = require("../models/assignmentModel");
const supabase = require("../config/supabase");

// ============================
// Upload Assignment
// ============================
const uploadAssignment = async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a file."
            });
        }

        const fileName = `${Date.now()}-${req.file.originalname}`;

        // Upload to Supabase Storage
        const { error } = await supabase.storage
            .from(process.env.SUPABASE_BUCKET)
            .upload(fileName, req.file.buffer, {
                contentType: req.file.mimetype,
                upsert: false
            });

        if (error) {
            console.log(error);
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }

        // Get Public URL
        const { data } = supabase.storage
            .from(process.env.SUPABASE_BUCKET)
            .getPublicUrl(fileName);

        const assignment = new Assignment({

            teacherId: req.body.teacherId,
            teacherName: req.body.teacherName,

            subject: req.body.subject,
            semester: req.body.semester,

            title: req.body.title,
            description: req.body.description,

            fileName: req.file.originalname,
            fileUrl: data.publicUrl,
            publicId: fileName

        });

        await assignment.save();

        return res.status(201).json({
            success: true,
            message: "Assignment uploaded successfully."
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }
};

// ============================
// Teacher Assignments
// ============================
const getTeacherAssignments = async (req, res) => {

    try {

        const assignments = await Assignment.find({

            teacherId: req.params.teacherId

        }).sort({

            uploadDate: -1

        });

        res.json(assignments);

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};

// ============================
// Student Assignments
// ============================
const getStudentAssignments = async (req, res) => {

    try {

        const assignments = await Assignment.find({

            semester: req.params.semester

        }).sort({

            uploadDate: -1

        });

        res.json(assignments);

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};

// ============================
// Download Assignment
// ============================
const downloadAssignment = async (req, res) => {

    try {

        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {

            return res.status(404).json({

                success: false,
                message: "Assignment not found."

            });

        }

        res.redirect(assignment.fileUrl);

    }

    catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};

// ============================
// Delete Assignment
// ============================
const deleteAssignment = async (req, res) => {
    try {

        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).json({
                success: false,
                message: "Assignment not found."
            });
        }

        // Delete file from Supabase
        const { error } = await supabase.storage
            .from(process.env.SUPABASE_BUCKET)
            .remove([assignment.publicId]);

        if (error) {
            console.log(error);
        }

        // Delete from MongoDB
        await Assignment.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Assignment deleted successfully."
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
    uploadAssignment,
    getTeacherAssignments,
    getStudentAssignments,
    downloadAssignment,
    deleteAssignment
};