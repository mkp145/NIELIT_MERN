const Notice = require("../models/noticeModel");


// =====================================================
// ADD / PUBLISH NOTICE
// =====================================================

const addNotice = async (req, res) => {

    try {

        const {
            teacherId,
            teacherName,
            title,
            message,
            createdByRole,
            targetAudience,
            priority
        } = req.body;


        // =====================================
        // VALIDATION
        // =====================================

        if (!title || !message) {

            return res.status(400).json({

                success: false,

                message:
                    "Title and message are required."

            });

        }


        // =====================================
        // CREATE NOTICE
        // =====================================

        const notice = await Notice.create({

            teacherId:
                teacherId || "",

            teacherName:
                teacherName || "Administrator",

            title:
                title.trim(),

            message:
                message.trim(),

            createdByRole:
                createdByRole || "teacher",

            targetAudience:
                targetAudience || "all",

            priority:
                priority || "normal"

        });


        // =====================================
        // SUCCESS
        // =====================================

        res.status(201).json({

            success: true,

            message:
                "Notice published successfully.",

            notice

        });


    } catch (err) {

        console.log(
            "Add Notice Error:",
            err
        );


        res.status(500).json({

            success: false,

            message:
                err.message

        });

    }

};


// =====================================================
// GET ALL NOTICES
// =====================================================

const getNotices = async (req, res) => {

    try {

        const notices =
            await Notice.find()
                .sort({
                    createdAt: -1
                });


        res.status(200).json({

            success: true,

            notices

        });


    } catch (err) {

        console.log(
            "Get Notices Error:",
            err
        );


        res.status(500).json({

            success: false,

            message:
                err.message

        });

    }

};


// =====================================================
// DELETE NOTICE
// =====================================================

const deleteNotice = async (req, res) => {

    try {

        // =====================================
        // FIND NOTICE
        // =====================================

        const notice =
            await Notice.findById(
                req.params.id
            );


        // =====================================
        // NOTICE NOT FOUND
        // =====================================

        if (!notice) {

            return res.status(404).json({

                success: false,

                message:
                    "Notice not found."

            });

        }


        // =====================================
        // GET USER INFORMATION
        // =====================================

        const role =
            req.query.role;

        const userId =
            req.query.userId;


        // =====================================
        // ADMIN
        // =====================================

        if (role === "admin") {

            await Notice.findByIdAndDelete(
                req.params.id
            );


            return res.status(200).json({

                success: true,

                message:
                    "Notice deleted successfully."

            });

        }


        // =====================================
        // TEACHER
        // =====================================

        if (role === "teacher") {

            // Teacher can delete
            // ONLY their own notice

            if (
                notice.teacherId !== userId
            ) {

                return res.status(403).json({

                    success: false,

                    message:
                        "You can only delete your own notices."

                });

            }


            await Notice.findByIdAndDelete(
                req.params.id
            );


            return res.status(200).json({

                success: true,

                message:
                    "Notice deleted successfully."

            });

        }


        // =====================================
        // INVALID ROLE
        // =====================================

        return res.status(403).json({

            success: false,

            message:
                "Unauthorized."

        });


    } catch (err) {

        console.log(
            "Delete Notice Error:",
            err
        );


        return res.status(500).json({

            success: false,

            message:
                "Server Error."

        });

    }

};


// =====================================================
// UPDATE NOTICE
// =====================================================

const updateNotice = async (req, res) => {

    try {

        // =====================================
        // FIND NOTICE
        // =====================================

        const notice =
            await Notice.findById(
                req.params.id
            );


        // =====================================
        // NOTICE NOT FOUND
        // =====================================

        if (!notice) {

            return res.status(404).json({

                success: false,

                message:
                    "Notice not found."

            });

        }


        // =====================================
        // ALLOWED FIELDS
        // =====================================

        const allowedFields = [

            "title",

            "message",

            "targetAudience",

            "priority"

        ];


        // =====================================
        // UPDATE ONLY ALLOWED FIELDS
        // =====================================

        allowedFields.forEach(
            (field) => {

                if (
                    req.body[field] !==
                    undefined
                ) {

                    notice[field] =
                        req.body[field];

                }

            }
        );


        // =====================================
        // VALIDATE EMPTY TITLE / MESSAGE
        // =====================================

        if (
            !notice.title ||
            !notice.message
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Title and message are required."

            });

        }


        // =====================================
        // SAVE
        // =====================================

        await notice.save();


        // =====================================
        // SUCCESS
        // =====================================

        res.status(200).json({

            success: true,

            message:
                "Notice updated successfully.",

            notice

        });


    } catch (err) {

        console.log(
            "Update Notice Error:",
            err
        );


        res.status(500).json({

            success: false,

            message:
                err.message

        });

    }

};


// =====================================================
// EXPORT
// =====================================================

module.exports = {

    addNotice,

    getNotices,

    updateNotice,

    deleteNotice

};