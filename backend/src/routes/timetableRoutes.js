const express = require("express");

const router = express.Router();


const {

    getTimetable,

    getTimetableEntry,

    addTimetable,

    updateTimetable,

    deleteTimetable

} = require(
    "../controllers/timetableController"
);


// =====================================================
// TIMETABLE
// =====================================================

// Get all timetable entries

router.get(
    "/timetable",
    getTimetable
);


// Get one timetable entry

router.get(
    "/timetable/:id",
    getTimetableEntry
);


// Add timetable

router.post(
    "/timetable",
    addTimetable
);


// Update timetable

router.put(
    "/timetable/:id",
    updateTimetable
);


// Delete timetable

router.delete(
    "/timetable/:id",
    deleteTimetable
);


module.exports = router;