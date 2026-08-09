const express = require("express");

const router = express.Router();

const {
    getNotifications,
    markAsRead
} = require("../controllers/notificationController");

router.get(
    "/notifications/:userId",
    getNotifications
);

router.patch(
    "/notifications/read/:id",
    markAsRead
);

module.exports = router;