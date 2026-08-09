import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";
import TeacherProfile from "../Components/TeacherProfile";
import ReminderCard from "../Components/ReminderCard";
import AddNotice from "../Components/AddNotice";
import NoticeList from "../Components/NoticeList";
import Assignment from "../Components/Assignment";
import UploadedAssignments from "../Components/UploadedAssignments";
import TeacherStats from "./TeacherStats";
import "./TeacherDashboard.css";
import React from "react";


export default function TeacherDashboard() {

    const navigate = useNavigate();

    const [open, setOpen] = useState(false);
    const [teacher, setTeacher] = useState(null);
    const [assignments, setAssignments] = useState([]);

    const [stats, setStats] = useState({
        students: 0,
        subjects: 0,
        notices: 0,
        assignments: 0,
    });

    // ===============================
    // Check Login
    // ===============================
    useEffect(() => {
        const token = localStorage.getItem("Token");
        const role = localStorage.getItem("role");

        if (!token || role !== "teacher") {
            navigate("/login");
        }
    }, [navigate]);

    // ===============================
    // Load Assignments
    // ===============================
    const loadAssignments = async () => {
        const teacherId = localStorage.getItem("userId");

        try {
            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/assignment/teacher/${teacherId}`
            );

            const data = await res.json();

            setAssignments(data);
        } catch (err) {
            console.log(err);
        }
    };

    // ===============================
    // Load Dashboard Stats
    // ===============================
    const loadStats = async (teacherId) => {
        try {
            const res = await fetch(
                `${process.env.REACT_APP_API_URL}/api/teacher/stats/${teacherId}`
            );

            const data = await res.json();

            if (data.success) {
                setStats({
                    students: data.students,
                    subjects: data.subjects,
                    notices: data.notices,
                    assignments: data.assignments,
                });
            }
        } catch (err) {
            console.log(err);
        }
    };

    // ===============================
    // Fetch Teacher
    // ===============================
    useEffect(() => {
        const userId = localStorage.getItem("userId");

        if (!userId) return;

        fetch(`${process.env.REACT_APP_API_URL}/api/teacher/${userId}`)
            .then((res) => res.json())
            .then((data) => {
                setTeacher(data);

                loadAssignments();
                loadStats(userId);
            })
            .catch((err) => console.log(err));
    }, []);

    if (!teacher) {
        return (
            <div className="loading-screen">
                <h2>Loading Teacher Dashboard...</h2>
            </div>
        );
    }

    return (
        <div className={`dashboard-container ${open ? "sidebar-open" : ""}`}>
            <Sidebar
                open={open}
                setOpen={setOpen}
            />

            <div className="dashboard-content">
                <Topbar
                    teacher={teacher}
                    title="Teacher Dashboard"
                />

                <TeacherStats stats={stats} />

                <div className="dashboard-main">

                    {/* Profile */}
                    <section id="profile">
                        <TeacherProfile teacher={teacher} />
                    </section>

                    <div className="teacher-grid">

                        {/* Reminder */}
                        <section id="reminders">
                            <ReminderCard teacher={teacher} />
                        </section>

                        {/* Publish Notice */}
                        <section id="publish-notice">
                            <AddNotice teacher={teacher} />
                        </section>

                        {/* Upload Assignment */}
                        <section id="upload-assignment">
                            <Assignment
                                teacher={teacher}
                                loadAssignments={() => {
                                    loadAssignments();
                                    loadStats(teacher.userId);
                                }}
                            />
                        </section>

                        {/* Notice List */}
                        <section id="notice-list">
                            <NoticeList
                                teacher={teacher}
                                loadStats={() => loadStats(teacher.userId)}
                            />
                        </section>

                        {/* Uploaded Assignments */}
                        <section id="uploaded-assignments">
                            <UploadedAssignments
                                assignments={assignments}
                            />
                        </section>

                    </div>

                </div>
            </div>
        </div>
    );
}