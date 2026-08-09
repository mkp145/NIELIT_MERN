const express = require("express");

const router = express.Router();


const {

    addNotice,
    getNotices,
    updateNotice,
    deleteNotice

} = require("../controllers/noticeController");


// =====================================================
// CREATE NOTICE
// =====================================================

router.post(
    "/notice",
    addNotice
);


// =====================================================
// GET ALL NOTICES
// =====================================================

router.get(
    "/notice",
    getNotices
);


// =====================================================
// UPDATE NOTICE
// =====================================================

router.put(
    "/notice/:id",
    updateNotice
);


// =====================================================
// DELETE NOTICE
// =====================================================

router.delete(
    "/notice/:id",
    deleteNotice
);


module.exports = router;