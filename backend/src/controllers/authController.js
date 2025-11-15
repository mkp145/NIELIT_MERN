require("dotenv").config();
const User = require("../models/userModel");
const JWT = require("jsonwebtoken");

const login = async (req, res) => {
    try {
        const { userId, password } = req.body;
        if (password && userId) {
            let newUser = await User.findOne(req.body);
            if (newUser) {
                JWT.sign({ newUser }, process.env.JWT_SECRET, { expiresIn: "1hr" }, (err, token) => {
                    if (err) {
                        res.status(400).json({ message: "Somethig went wrong" });
                    }
                    else {
                        res.send({
                            auth :token
                        });
                    }
                })
            }
            else {
                (res.status(404).json({ message: `User with userId ${userId} not found` }));
            }
        }
        else {
            res.status(400).json({ message: "Invalid credentials" });
        }
    } catch (err) {
        res.status(500).json({ message: "Something went wrong" });
    }
};

module.exports = { login };
