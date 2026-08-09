const express = require("express");

const router =
    express.Router();

const {

    getFees,
    getFeeById,
    addFee,
    updateFee,
    deleteFee

} = require("../controllers/feeController");


// GET ALL FEES
router.get(
    "/fees",
    getFees
);


// GET SINGLE FEE
router.get(
    "/fees/:id",
    getFeeById
);


// ADD FEE
router.post(
    "/fees",
    addFee
);


// UPDATE FEE
router.put(
    "/fees/:id",
    updateFee
);


// DELETE FEE
router.delete(
    "/fees/:id",
    deleteFee
);


module.exports = router;