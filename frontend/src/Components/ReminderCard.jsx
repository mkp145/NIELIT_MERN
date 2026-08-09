import React from "react";

export default function ReminderCard() {
    return (
        <div className="teacher-card">

            <h2>📋 Reminders</h2>

            <ul className="reminder-list">
                <li>Upload attendance before 5:00 PM</li>
                <li>Review pending assignments</li>
                <li>Publish important notices</li>
                <li>Update internal assessment marks</li>
                <li>Check student attendance report</li>
            </ul>

        </div>
    );
}