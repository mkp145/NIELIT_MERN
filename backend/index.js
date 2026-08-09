require("dotenv").config();

const express = require("express");
const cors = require("cors");

const dbConnect = require("./src/middlewares/config/dbConnect");
const path = require("path");

const authRoutes = require("./src/routes/authRoutes");
const dashRoutes = require("./src/routes/dashRoutes");
const studentRoute = require("./src/routes/studentRoute");
const notificationRoute = require("./src/routes/notificationRoute");
const teacherRoute = require("./src/routes/teacherRoute");
const noticeRoute = require("./src/routes/noticeRoute");
const assignmentRoute = require("./src/routes/assignmentRoute");
const dashboardStatsRoute = require("./src/routes/dashboardStats");
const adminRoute = require("./src/routes/adminRoute");
const courseRoute = require("./src/routes/courseRoute");
const subjectRoute = require("./src/routes/subjectRoute");
const semesterRoutes = require("./src/routes/semesterRoutes");
const resultRoute = require("./src/routes/resultRoute");
const feeRoute = require("./src/routes/feeRoute");
const reportRoute = require("./src/routes/reportRoute");
const timetableRoutes = require("./src/routes/timetableRoutes");
const libraryRoutes = require("./src/routes/libraryRoutes");

const app = express();

// Connect Database
dbConnect();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    console.log("METHOD:", req.method);
    console.log("URL:", req.originalUrl);
    console.log("BODY:", req.body);
    next();
});
// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashRoutes);
app.use("/api", studentRoute);
app.use("/api", notificationRoute);
app.use("/api", teacherRoute);
app.use("/api", noticeRoute);
app.use("/api", assignmentRoute);
app.use("/api", dashboardStatsRoute);
app.use("/api/admin", adminRoute);
app.use("/api", courseRoute);
app.use("/api/subjects",subjectRoute);
app.use("/api/semesters", semesterRoutes);
app.use("/api", resultRoute);
app.use("/api", feeRoute);
app.use("/api/admin", reportRoute);
app.use("/api", timetableRoutes);
app.use("/api", libraryRoutes);

// Start Server
const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
});
