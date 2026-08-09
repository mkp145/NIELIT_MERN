const express = require("express");

const router = express.Router();


const {

    getLibrary,

    addLibraryRecord,

    returnBook,

    deleteLibraryRecord

} = require(
    "../controllers/libraryController"
);


// =====================================================
// GET STUDENT LIBRARY
// =====================================================

router.get(
    "/library/:userId",
    getLibrary
);


// =====================================================
// ISSUE BOOK
// =====================================================

router.post(
    "/library",
    addLibraryRecord
);


// =====================================================
// RETURN BOOK
// =====================================================

router.put(
    "/library/:id/return",
    returnBook
);


// =====================================================
// DELETE RECORD
// =====================================================

router.delete(
    "/library/:id",
    deleteLibraryRecord
);


module.exports = router;