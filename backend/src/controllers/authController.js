require("dotenv").config();

const User = require("../models/userModel");
const JWT = require("jsonwebtoken");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

/* =====================================
   LOGIN
===================================== */

const login = async (req, res) => {
    try {

        const { userId, password } = req.body;

        if (!userId || !password) {
            return res.status(400).json({
                success: false,
                message: "User ID and Password are required."
            });
        }

        const user = await User.findOne({
            userId,
            password
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid User ID or Password."
            });
        }

        JWT.sign(
            {
                userId: user.userId,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            },
            (err, token) => {

                if (err) {
                    return res.status(500).json({
                        success: false,
                        message: "Unable to generate token."
                    });
                }

                return res.status(200).json({
                    success: true,
                    auth: token,
                    role: user.role,
                    userId: user.userId
                });

            }
        );

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};


/* =====================================
   FORGOT PASSWORD
===================================== */

const forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Email not found."
            });
        }

        const token = crypto.randomBytes(32).toString("hex");

        user.resetPasswordToken = token;
        user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

        await user.save();

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASS
            }
        });

        const link = `http://localhost:3000/reset-password/${token}`;

        await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: "Reset Password",
            html: `
                <h2>Password Reset</h2>
                <p>Click the link below to reset your password.</p>
                <a href="${link}">${link}</a>
            `
        });

        return res.status(200).json({
            success: true,
            message: "Reset email sent successfully."
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};


/* =====================================
   RESET PASSWORD
===================================== */

const resetPassword = async (req, res) => {

    try {

        const { token } = req.params;
        const { password } = req.body;

        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpire: {
                $gt: Date.now()
            }
        });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired token."
            });
        }

        user.password = password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password updated successfully."
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};


module.exports = {
    login,
    forgotPassword,
    resetPassword
};