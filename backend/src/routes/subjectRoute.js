const express = require("express");

const router = express.Router();

const {

    addSubject,

    getSubjects,

    getSubject,

    updateSubject,

    deleteSubject

} = require("../controllers/subjectController");


// =====================================================
// ADD SUBJECT
// =====================================================

router.post(
    "/",
    addSubject
);


// =====================================================
// GET ALL SUBJECTS
// =====================================================

router.get(
    "/",
    getSubjects
);


// =====================================================
// GET SINGLE SUBJECT
// =====================================================

router.get(
    "/:subjectId",
    getSubject
);


// =====================================================
// UPDATE SUBJECT
// =====================================================

router.put(
    "/:subjectId",
    updateSubject
);


// =====================================================
// DELETE SUBJECT
// =====================================================

router.delete(
    "/:subjectId",
    deleteSubject
);


module.exports = router;