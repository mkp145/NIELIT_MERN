const mongoose = require("mongoose");


// =====================================================
// LIBRARY SCHEMA
// =====================================================

const librarySchema = new mongoose.Schema({

    userId: {
        type: String,
        required: true
    },

    bookTitle: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        default: "",
        trim: true
    },

    isbn: {
        type: String,
        default: "",
        trim: true
    },

    issueDate: {
        type: Date,
        required: true
    },

    dueDate: {
        type: Date,
        required: true
    },

    returnDate: {
        type: Date,
        default: null
    },

    status: {
        type: String,
        enum: [
            "issued",
            "returned",
            "overdue"
        ],
        default: "issued"
    }

}, {
    timestamps: true
});


module.exports =
    mongoose.model(
        "Library",
        librarySchema
    );