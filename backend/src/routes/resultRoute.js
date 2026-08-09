const express = require("express");

const router = express.Router();

const {
    getResults,
    getResult,
    addResult,
    updateResult,
    deleteResult
} = require("../controllers/resultController");


// GET ALL
router.get(
    "/results",
    getResults
);


// GET ONE
router.get(
    "/results/:id",
    getResult
);


// ADD
router.post(
    "/results",
    addResult
);


// UPDATE
router.put(
    "/results/:id",
    updateResult
);


// DELETE
router.delete(
    "/results/:id",
    deleteResult
);


module.exports = router;