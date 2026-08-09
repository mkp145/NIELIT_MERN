import React from "react";
import ReactDOM from "react-dom/client";
import {
    createBrowserRouter,
    RouterProvider
} from "react-router-dom";

import ProtectedRoute from "./Components/ProtectedRoute";

import "./index.css";


// =====================================================
// PUBLIC COMPONENTS
// =====================================================

import Home from "./Home";

import About from "./Components/AboutUs";
import Course from "./Components/AvailableCourse";
import Contact from "./Components/ContactUs";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import Header from "./Components/Header";

import Forgotpass from "./Components/ForgotPass";
import Login from "./Components/Login";

import NotFound from "./Pages/NotFound";

// =====================================================
// STUDENT PAGES
// =====================================================

import Dashboard from "./Pages/Dashboard";
import Profile from "./Pages/Profile";
import Attendance from "./Pages/Attendance";
import Courses from "./Pages/Courses";
import Results from "./Pages/Results";
import Fees from "./Pages/Fees";
import Library from "./Pages/Library";
import Notices from "./Pages/Notices";
import Timetable from "./Pages/Timetable";

import ResetPassword from "./Pages/ResetPassword";


// =====================================================
// TEACHER PAGES
// =====================================================

import TeacherDashboard from "./Pages/TeacherDashboard";
import TeacherProfilePage from "./Pages/TeacherProfilePage";
import TeacherTimetable from "./Pages/TeacherTimetable";

// =====================================================
// ADMIN PAGES
// =====================================================

import AdminDashboard from "./Pages/AdminDashboard";
import AdminProfile from "./Pages/AdminProfile";


// =====================================================
// ADMIN - STUDENTS
// =====================================================

import AdminStudents from "./Pages/AdminStudents";
import AdminStudentView from "./Pages/AdminStudentView";
import AdminStudentEdit from "./Pages/AdminStudentEdit";


// =====================================================
// ADMIN - TEACHERS
// =====================================================

import AdminTeachers from "./Pages/AdminTeachers";
import AdminTeacherEdit from "./Pages/AdminTeacherEdit";
import AdminTeacherView from "./Pages/AdminTeacherView";


// =====================================================
// ADMIN - NOTICES
// =====================================================

import AdminNotices from "./Pages/AdminNotices";


// =====================================================
// ADMIN - COURSES
// =====================================================

import AdminCourses from "./Pages/AdminCourses";
import AdminCourseAdd from "./Pages/AdminCourseAdd";


// =====================================================
// ADMIN - SUBJECTS
// =====================================================

import AdminSubjects from "./Pages/AdminSubjects";
import AdminSubjectAdd from "./Pages/AdminSubjectAdd";
import AdminSubjectView from "./Pages/AdminSubjectView";
import AdminSubjectEdit from "./Pages/AdminSubjectEdit";

// =====================================================
// ADMIN - SEMESTERS
// =====================================================

import AdminSemesters from "./Pages/AdminSemesters";
import AdminSemesterAdd from "./Pages/AdminSemesterAdd";
import AdminSemesterView from "./Pages/AdminSemesterView";
import AdminSemesterEdit from "./Pages/AdminSemesterEdit";

// =====================================================
// ADMIN - ATTENDANCE
// =====================================================

import AdminAttendance from "./Pages/AdminAttendance";
import AdminAttendanceAdd from "./Pages/AdminAttendanceAdd";
import AdminAttendanceView from "./Pages/AdminAttendanceView";
import AdminAttendanceEdit from "./Pages/AdminAttendanceEdit";

// =====================================================
// ADMIN - RESULTS
// =====================================================

import AdminResults from "./Pages/AdminResults";
import AddResult from "./Pages/AddResult";
import ViewResult from "./Pages/ViewResult";
import EditResult from "./Pages/EditResult";

// =====================================================
// ADMIN - FEES
// =====================================================

import AdminFees from "./Pages/AdminFees";
import AddFee from "./Pages/AddFee";
import ViewFee from "./Pages/ViewFee";
import EditFee from "./Pages/EditFee";

import AdminReports from "./Pages/AdminReports";
// =====================================================
// ROUTER
// =====================================================

const router = createBrowserRouter([


    // =====================================================
    // HOME
    // =====================================================

    {
        path: "/",

        element: <Home />
    },


    // =====================================================
    // ABOUT
    // =====================================================

    {
        path: "/about-us",

        element: (
            <>
                <Header />
                <Navbar />
                <About />
                <Footer />
            </>
        )
    },


    // =====================================================
    // AVAILABLE COURSES
    // =====================================================

    {
        path: "/available-courses",

        element: (
            <>
                <Header />
                <Navbar />
                <Course />
                <Footer />
            </>
        )
    },


    // =====================================================
    // CONTACT
    // =====================================================

    {
        path: "/contact-us",

        element: (
            <>
                <Header />
                <Navbar />
                <Contact />
                <Footer />
            </>
        )
    },


    // =====================================================
    // LOGIN
    // =====================================================

    {
        path: "/login",

        element: (
            <>
                <Header />
                <Login />
            </>
        )
    },


    // =====================================================
    // FORGOT PASSWORD
    // =====================================================

    {
        path: "/login/forgot-password",

        element: (
            <>
                <Header />
                <Forgotpass />
            </>
        )
    },


    // =====================================================
    // RESET PASSWORD
    // =====================================================

    {
        path: "/reset-password/:token",

        element: <ResetPassword />
    },


    // =====================================================
    // =====================================================
    // STUDENT PORTAL
    // =====================================================
    // =====================================================


    // STUDENT DASHBOARD

    {
        path: "/dashboard",

        element: (
            <ProtectedRoute allowedRole="student">

                <Dashboard />

            </ProtectedRoute>
        )
    },


    // STUDENT PROFILE

    {
        path: "/profile",

        element: (
            <ProtectedRoute allowedRole="student">

                <Profile />

            </ProtectedRoute>
        )
    },


    // STUDENT ATTENDANCE

    {
        path: "/attendance",

        element: (
            <ProtectedRoute allowedRole="student">

                <Attendance />

            </ProtectedRoute>
        )
    },


    // STUDENT COURSES

    {
        path: "/courses",

        element: (
            <ProtectedRoute allowedRole="student">

                <Courses />

            </ProtectedRoute>
        )
    },


    // STUDENT RESULTS

    {
        path: "/results",

        element: (
            <ProtectedRoute allowedRole="student">

                <Results />

            </ProtectedRoute>
        )
    },


    // STUDENT FEES

    {
        path: "/fees",

        element: (
            <ProtectedRoute allowedRole="student">

                <Fees />

            </ProtectedRoute>
        )
    },


    // STUDENT LIBRARY

    {
        path: "/library",

        element: (
            <ProtectedRoute allowedRole="student">

                <Library />

            </ProtectedRoute>
        )
    },


    // STUDENT NOTICES

    {
        path: "/notices",

        element: (
            <ProtectedRoute allowedRole="student">

                <Notices />

            </ProtectedRoute>
        )
    },


    // STUDENT TIMETABLE

    {
        path: "/timetable",

        element: (
            <ProtectedRoute allowedRole="student">

                <Timetable />

            </ProtectedRoute>
        )
    },


    // =====================================================
    // =====================================================
    // TEACHER PORTAL
    // =====================================================
    // =====================================================


    // TEACHER DASHBOARD

    {
        path: "/teacher/dashboard",

        element: (
            <ProtectedRoute allowedRole="teacher">

                <TeacherDashboard />

            </ProtectedRoute>
        )
    },


    // TEACHER PROFILE

    {
        path: "/teacher/profile",

        element: (
            <ProtectedRoute allowedRole="teacher">
                <TeacherProfilePage />
            </ProtectedRoute>
        )
    },

    {

        path: "/teacher/timetable",

        element: (
        <ProtectedRoute allowedRole="teacher">
            <TeacherTimetable />
        </ProtectedRoute>)

    },

    // =====================================================
    // =====================================================
    // ADMIN PORTAL
    // =====================================================
    // =====================================================


    // =====================================================
    // ADMIN DASHBOARD
    // =====================================================

    {
        path: "/admin/dashboard",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminDashboard />

            </ProtectedRoute>
        )
    },


    // =====================================================
    // ADMIN PROFILE
    // =====================================================

    {
        path: "/admin/profile",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminProfile />

            </ProtectedRoute>
        )
    },


    // =====================================================
    // ADMIN COURSES
    // =====================================================


    // ALL COURSES

    {
        path: "/admin/courses",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminCourses />

            </ProtectedRoute>
        )
    },


    // ADD COURSE

    {
        path: "/admin/courses/add",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminCourseAdd />

            </ProtectedRoute>
        )
    },


    // =====================================================
    // ADMIN SUBJECTS
    // =====================================================


    // ALL SUBJECTS

    {
        path: "/admin/subjects",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminSubjects />

            </ProtectedRoute>
        )
    },


    // ADD SUBJECT

    {
        path: "/admin/subjects/add",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminSubjectAdd />

            </ProtectedRoute>
        )
    },


    // VIEW SUBJECT

    {
        path: "/admin/subjects/:subjectId",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminSubjectView />

            </ProtectedRoute>
        )
    },


    // EDIT SUBJECT

    {
        path: "/admin/subjects/edit/:subjectId",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminSubjectEdit />

            </ProtectedRoute>
        )
    },

    {
        path: "/admin/semesters",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminSemesters />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/semesters/add",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminSemesterAdd />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/semesters/:semesterId",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminSemesterView />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/semesters/edit/:semesterId",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminSemesterEdit />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/attendance",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminAttendance />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/attendance/add",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminAttendanceAdd />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/attendance/:attendanceId",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminAttendanceView />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/attendance/edit/:attendanceId",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminAttendanceEdit />
            </ProtectedRoute>
        )
    },

    // =====================================================
    // ADMIN STUDENTS
    // =====================================================


    // ALL STUDENTS

    {
        path: "/admin/students",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminStudents />

            </ProtectedRoute>
        )
    },


    // VIEW STUDENT

    {
        path: "/admin/students/:userId",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminStudentView />

            </ProtectedRoute>
        )
    },


    // EDIT STUDENT

    {
        path: "/admin/students/:userId/edit",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminStudentEdit />

            </ProtectedRoute>
        )
    },


    // =====================================================
    // ADMIN TEACHERS
    // =====================================================


    // ALL TEACHERS

    {
        path: "/admin/teachers",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminTeachers />

            </ProtectedRoute>
        )
    },


    // VIEW TEACHER

    {
        path: "/admin/teachers/:userId",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminTeacherView />

            </ProtectedRoute>
        )
    },


    // EDIT TEACHER

    {
        path: "/admin/teachers/edit/:userId",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminTeacherEdit />

            </ProtectedRoute>
        )
    },


    // =====================================================
    // ADMIN NOTICES
    // =====================================================

    {
        path: "/admin/notices",

        element: (
            <ProtectedRoute allowedRole="admin">

                <AdminNotices />

            </ProtectedRoute>
        )
    },

    {
        path: "/admin/results",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminResults />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/results/add",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AddResult />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/results/:id",
        element: (
            <ProtectedRoute allowedRole="admin">
                <ViewResult />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/results/edit/:id",
        element: (
            <ProtectedRoute allowedRole="admin">
                <EditResult />
            </ProtectedRoute>
        )
    },

    {

        path: "/admin/fees",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminFees />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/fees/add",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AddFee />
            </ProtectedRoute>
        )
    },

    {
        path: "/admin/fees/view/:id",
        element: (
            <ProtectedRoute allowedRole="admin">
                <ViewFee />
            </ProtectedRoute>
        )
    },


    {
        path: "/admin/fees/edit/:id",
        element: (
            <ProtectedRoute allowedRole="admin">
                <EditFee />
            </ProtectedRoute>
        )
    },

    {

        path: "/admin/reports",
        element: (
            <ProtectedRoute allowedRole="admin">
                <AdminReports />
            </ProtectedRoute>
        )

    },


    // =====================================================
    // 404
    // =====================================================

    {
        path: "*",
        element: (< NotFound />)
    }

]);


// =====================================================
// REACT ROOT
// =====================================================

const root =
    ReactDOM.createRoot(
        document.getElementById("root")
    );


root.render(

    <RouterProvider
        router={router}
    />

);