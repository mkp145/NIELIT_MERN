const mongoose = require("mongoose");


// =====================================================
// ADMIN SCHEMA
// =====================================================

const adminSchema = new mongoose.Schema(
    {

        // =================================================
        // USER ID
        // Links admin profile with user_login account
        // =================================================

        userId: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },


        // =================================================
        // FULL NAME
        // =================================================

        fullName: {
            type: String,
            required: true,
            trim: true
        },


        // =================================================
        // EMAIL
        // =================================================

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },


        // =================================================
        // PHONE
        // =================================================

        phone: {
            type: String,
            default: "",
            trim: true
        },


        // =================================================
        // PROFILE IMAGE
        // =================================================

        profileImage: {
            type: String,
            default: ""
        },


        // =================================================
        // ROLE
        // =================================================

        role: {
            type: String,
            default: "admin",
            enum: ["admin"]
        }

    },

    {
        timestamps: true
    }

);


// =====================================================
// EXPORT
// =====================================================

module.exports =
    mongoose.model(
        "Admin",
        adminSchema
    );