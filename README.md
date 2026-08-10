# 🎓 NIELIT_MERN

<p align="center">
  <img src="https://img.shields.io/badge/MERN-Stack-3DDC84?style=for-the-badge" />
  <img src="https://img.shields.io/badge/React-18%2B-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-API-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Supabase-PDF%20Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" />
  <img src="https://img.shields.io/badge/Cloudinary-Media%20Storage-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white" />
  <img src="https://img.shields.io/badge/Multer-File%20Upload-FF6B35?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Mongoose-ODM-880000?style=for-the-badge&logo=mongoose&logoColor=white" />
  <img src="https://img.shields.io/badge/Git-Version%20Control-F05032?style=for-the-badge&logo=git&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" />
</p>

<p align="center">
  <strong>🚀 Modernizing University Management Through Digital Transformation</strong>
</p>

<p align="center">
  A full-stack university management and ERP platform built using the MERN Stack.
</p>

## 📖 Overview

NIELIT_MERN is a full-stack university management and ERP platform developed using the MERN Stack.

The project is designed to digitize important university workflows and provide a centralized platform for students, teachers, and administrators.

The system follows a role-based architecture with dedicated functionality for:

- 👨‍🎓 Students
- 👨‍🏫 Teachers
- 👨‍💼 Administrators

The platform includes academic management, timetable management, fee management, library information, notices, profile management, file uploads, and role-based dashboards.

## 🎯 Objectives

- 🎓 Digitize university operations
- 📄 Reduce manual paperwork
- 📚 Improve access to academic services
- 👨‍🏫 Improve communication between students and teachers
- 🔐 Provide centralized data management
- ⚡ Improve administrative efficiency
- 📊 Provide role-based dashboards
- 🗓️ Digitize timetable management
- 💰 Manage student fee records
- 📖 Manage library information
- 📢 Centralize university notices
- ☁️ Provide cloud-based profile image storage
- 🚀 Build a scalable university ERP ecosystem

## ✨ Features

### 👨‍🎓 Student Portal

Students can access a dedicated dashboard containing:

- 🏠 Dashboard
- 👤 My Profile
- 📚 Courses
- 📊 Attendance
- 📝 Results
- 💰 Fees
- 📖 Library
- 🕐 Timetable
- 📢 Notices
- 🔔 Notifications

### 👨‍🏫 Teacher Portal

Teachers receive a dedicated dashboard for academic management.

**Features**

- 🏠 Teacher Dashboard
- 👤 Teacher Profile
- 📤 Upload Assignment
- 📚 Uploaded Assignments
- 📢 Publish Notice
- 📋 Notice List
- ⏰ Reminders

**Teacher Timetable Management**

Teachers can:

- ➕ Add timetable entries
- ✏️ Edit timetable entries
- 🗑️ Delete timetable entries
- 📅 Select class day
- ⏰ Set class time
- 📚 Add subject
- 👨‍🏫 Add teacher information
- 🎓 Select course
- 📖 Select semester

### 👨‍💼 Admin Portal

Administrators have centralized access to university management.

**Features**

- 📊 Admin Dashboard
- 👤 Admin Profile
- 👨‍🎓 Student Management
- 👨‍🏫 Teacher Management
- 🗓️ Timetable Management
- 💰 Fee Management
- 📖 Library Management
- 📢 Notice Management
- ⚙️ Administrative Operations

## 🗓️ Timetable Management

The timetable module provides a structured way to manage university schedules.

Each timetable entry can contain:

| Field | Description |
|---|---|
| 📅 Day | Day of the class |
| ⏰ Time | Class timing |
| 📚 Subject | Subject being taught |
| 👨‍🏫 Teacher | Teacher name |
| 🏫 Room | Classroom or laboratory |
| 🎓 Course | Course information |
| 📖 Semester | Semester information |

**Day Ordering**

Timetable entries are sorted:

```
Monday
Tuesday
Wednesday
Thursday
Friday
Saturday
Sunday
```

Entries within the same day are also sorted by time.

**Example**

```json
{
  "day": "Monday",
  "time": "09:00 AM - 10:00 AM",
  "subject": "Machine Learning",
  "teacherName": "Prof. Anjali Verma",
  "room": "Lab 2",
  "course": "B.Tech CSE",
  "semester": "4"
}
```

## 💰 Fee Management

The fee module maintains student payment information.

**Fee Fields**

- Student ID
- Student Name
- Course
- Semester
- Fee Type
- Total Amount
- Paid Amount
- Due Amount
- Status
- Payment Date
- Transaction ID
- Remarks

**Automatic Calculation**

```
Due Amount = Total Amount - Paid Amount
```

**Payment Status**

- 🟢 Paid
- 🟡 Partial
- 🔴 Pending

**Example**

```json
{
  "studentId": "S001",
  "studentName": "Rahul Sharma",
  "course": "B.Tech CSE",
  "semester": "4",
  "feeType": "Semester Fee",
  "totalAmount": 85000,
  "paidAmount": 50000,
  "dueAmount": 35000,
  "status": "Partial",
  "paymentDate": "2026-08-07",
  "transactionId": "TXN20260001",
  "remarks": "First installment paid"
}
```

**Validation**

The backend validates:

- Total amount must be greater than zero
- Paid amount cannot be negative
- Paid amount cannot exceed total amount
- Required student information must be provided

## 📖 Library Management

The library module stores information about books issued to students.

**Library Fields**

- 📚 Book Name
- ✍️ Author
- 🔢 ISBN
- 📅 Issue Date
- 📅 Return Date
- 📌 Status

**Example**

```json
{
  "bookName": "An Introduction to Programming",
  "author": "John Doe",
  "isbn": "9780131103627",
  "issueDate": "2026-08-07",
  "status": "Issued"
}
```

## 📢 Notice Management

The notice module provides centralized university announcements.

**Notice Fields**

- 📌 Notice Title
- 📝 Notice Description
- 👨‍🏫 Teacher Name
- 📅 Creation Date

**Example**

```json
{
  "title": "Internal Examination Schedule",
  "notice": "The internal examinations will begin from Monday.",
  "teacherName": "Prof. Anjali Verma"
}
```

## 🖼️ Profile Image Upload

Profile image uploads use Multer + Cloudinary.

**Technologies**

- ☁️ Cloudinary
- 📦 Multer
- 📦 multer-storage-cloudinary
- 🗄️ MongoDB

**Upload Flow**

```
React Frontend
      │
      ▼
Profile Upload Form
      │
      ▼
Multer
      │
      ▼
Cloudinary
      │
      ▼
Image URL
      │
      ▼
MongoDB
```

**Supported Formats**

- JPG
- JPEG
- PNG
- WEBP

## 📄 Document (PDF) Storage

PDF documents (such as assignments, results, and reports) are stored using **Supabase Storage**.

**Technologies**

- 🗄️ Supabase Storage
- 📦 Multer
- 🗄️ MongoDB

**Upload Flow**

```
React Frontend
      │
      ▼
Document Upload Form
      │
      ▼
Multer
      │
      ▼
Supabase Storage Bucket
      │
      ▼
File URL
      │
      ▼
MongoDB
```

**Supported Format**

- PDF

**Notes**

- Cloudinary is used for profile/media images, while Supabase is used specifically for storing and retrieving PDF documents.
- Uploaded PDFs are referenced in MongoDB by their Supabase file URL.

## 🔐 Security

The project uses:

- 🔐 Authentication
- 🛡️ Role-based access
- 🔒 Protected routes
- 🔑 Environment variables
- ☁️ Secure cloud image storage
- 🗄️ Centralized MongoDB database
- ✅ Backend validation
- 🚫 Sensitive credentials excluded from Git

Sensitive credentials should be stored in `.env` files and never committed to GitHub.

## 🛠️ Tech Stack

### Frontend

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,js,html,css" height="60" />
</p>

- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- React Icons
- Fetch API

### Backend

<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,express" height="60" />
</p>

- Node.js
- Express.js
- REST APIs
- JavaScript
- Mongoose
- Multer
- CRUD operations

### Database

<p align="center">
  <img src="https://skillicons.dev/icons?i=mongodb" height="60" />
</p>

- MongoDB
- Mongoose ODM

MongoDB stores application data including:

- Users
- Students
- Teachers
- Admins
- Timetable
- Fees
- Notices
- Library
- Profiles

### Cloud & Storage

<p align="center">
  <img src="https://skillicons.dev/icons?i=cloudinary,supabase" height="60" />
</p>

- Cloudinary
- Supabase Storage
- Multer
- multer-storage-cloudinary

Cloudinary is used for profile image and media storage, while Supabase is used for storing PDF documents.

### Development Tools

<p align="center">
  <img src="https://skillicons.dev/icons?i=vscode,git,github,postman,npm" height="60" />
</p>

- Visual Studio Code
- Git
- GitHub
- Postman
- npm

## 🏗️ System Architecture

```
                 ┌──────────────────────┐
                 │      NIELIT ERP      │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   React Frontend     │
                 │                      │
                 │ Student / Teacher    │
                 │ Admin Dashboards     │
                 └──────────┬───────────┘
                            │
                         REST API
                            │
                            ▼
                 ┌──────────────────────┐
                 │   Express + Node.js  │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │ Controllers / Routes │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │       Mongoose       │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │       MongoDB        │
                 └──────────────────────┘

                            │
                            │ Profile Images
                            ▼
                 ┌──────────────────────┐
                 │      Cloudinary      │
                 └──────────────────────┘
```

## 👥 Role-Based Architecture

```
                    NIELIT_MERN
                         │
          ┌──────────────┼──────────────┐
          │              │              │
          ▼              ▼              ▼
      Student         Teacher          Admin
          │              │              │
          ▼              ▼              ▼
      Academic        Academic       University
      Services        Management     Management
```

## 📂 Project Structure

```
NIELIT_MERN/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── Components/
│       │   ├── Sidebar.jsx
│       │   ├── Topbar.jsx
│       │   ├── Navbar.jsx
│       │   └── ...
│       │
│       ├── Pages/
│       │   ├── Dashboard.jsx
│       │   ├── Profile.jsx
│       │   ├── Fees.jsx
│       │   ├── Library.jsx
│       │   ├── Notices.jsx
│       │   ├── Timetable.jsx
│       │   ├── TeacherTimetable.jsx
│       │   └── ...
│       │
│       ├── App.js
│       └── index.js
│
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   │
│   ├── controllers/
│   │   ├── feeController.js
│   │   ├── timetableController.js
│   │   ├── uploadController.js
│   │   └── ...
│   │
│   ├── middlewares/
│   │   └── upload.js
│   │
│   ├── models/
│   │   ├── Fee.js
│   │   ├── timetableModel.js
│   │   └── ...
│   │
│   ├── routes/
│   │   ├── feeRoutes.js
│   │   ├── timetableRoutes.js
│   │   └── ...
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## 🔗 API Endpoints

### Timetable API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/timetable` | Get all timetable entries |
| GET | `/api/timetable/:id` | Get one timetable entry |
| POST | `/api/timetable` | Add timetable entry |
| PUT | `/api/timetable/:id` | Update timetable entry |
| DELETE | `/api/timetable/:id` | Delete timetable entry |

**Add Timetable Example**

```
POST /api/timetable
```

```json
{
  "day": "Monday",
  "time": "09:00 AM - 10:00 AM",
  "subject": "Machine Learning",
  "teacherName": "Prof. Anjali Verma",
  "room": "Lab 2",
  "course": "B.Tech CSE",
  "semester": "4"
}
```

### 💰 Fee API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/fees` | Get all fee records |
| GET | `/api/fees/:id` | Get one fee record |
| POST | `/api/fees` | Add fee record |
| PUT | `/api/fees/:id` | Update fee record |
| DELETE | `/api/fees/:id` | Delete fee record |

### 🖼️ Profile Upload API

```
POST /api/upload-profile/:id
```

The request uses:

- `multipart/form-data`

Field:

- `image`

Upload flow:

```
Frontend
   ↓
Multer
   ↓
Cloudinary
   ↓
Image URL
   ↓
MongoDB
```

### 📄 PDF Upload API

```
POST /api/upload-document
```

The request uses:

- `multipart/form-data`

Field:

- `document`

Upload flow:

```
Frontend
   ↓
Multer
   ↓
Supabase Storage
   ↓
File URL
   ↓
MongoDB
```

## 🧪 Validation

### Timetable Validation

Required:

- Day
- Time
- Subject
- Teacher

Optional:

- Room
- Course
- Semester

### Fee Validation

Required:

- Student ID
- Student Name
- Course
- Semester
- Fee Type
- Total Amount

Invalid records are rejected when:

- Total amount <= 0
- Paid amount < 0
- Paid amount > Total amount
- Required fields are missing

## 📱 Responsive Design

The frontend is designed for:

- 🖥️ Desktop
- 💻 Laptop
- 📱 Mobile
- 📟 Tablet

Responsive functionality includes:

- Collapsible sidebar
- Responsive navigation
- Mobile-friendly forms
- Responsive cards
- Adaptive layouts

## 🧪 API Testing

APIs can be tested using Postman.

Example:

```
POST http://localhost:5000/api/timetable
```

Request body:

```json
{
  "day": "Monday",
  "time": "10:00 AM - 11:00 AM",
  "subject": "Artificial Intelligence",
  "teacherName": "Prof. Rahul Sharma",
  "room": "Room 204",
  "course": "B.Tech CSE",
  "semester": "4"
}
```

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/Prateek-Dhar-Dwivedi/NIELIT_MERN.git
```

### 2. Enter Project

```bash
cd NIELIT_MERN
```

### 🔧 Backend Setup

```bash
cd backend
npm install
```

Create `.env`:

```
PORT=5000

MONGO_URI=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_BUCKET=your_supabase_bucket_name
```

Start backend:

```bash
npm start
```

For development:

```bash
npm run dev
```

Backend:

```
http://localhost:5000
```

### 💻 Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm start
```

Frontend:

```
http://localhost:3000
```

## 🔐 Environment Variables

Never commit secrets to GitHub.

Recommended `.gitignore`:

```
node_modules/
.env
.env.local
build/
dist/
```

Never expose:

- `MONGO_URI`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `SUPABASE_ANON_KEY`

## 🎥 Project Demonstration

🚀 Live Demo / Project Demonstration:

▶️ Watch NIELIT_MERN Demo

## 📸 Screenshots

Recommended screenshot directory:

```
screenshots/
├── student-dashboard.png
├── teacher-dashboard.png
├── admin-dashboard.png
├── timetable.png
├── fees.png
└── profile.png
```

Example:

```markdown
![Student Dashboard](screenshots/student-dashboard.png)

![Teacher Dashboard](screenshots/teacher-dashboard.png)

![Admin Dashboard](screenshots/admin-dashboard.png)
```

## 🚀 Future Enhancements

Possible future improvements:

- 📝 Online Examination System
- 📊 Advanced Attendance Management
- 💳 Online Fee Payment
- 🎯 Placement Cell Dashboard
- 🤖 AI-Powered Student Assistant
- 📚 Learning Management System
- 🔔 Real-Time Notifications
- 📱 Mobile Application
- 📧 Email Notifications
- 📄 PDF Report Generation
- 🔍 Advanced Search and Filtering
- ⚠️ Timetable Conflict Detection
- 📈 Academic Analytics
- 🧑‍💻 Assignment Submission System
- 📊 Student Performance Analytics

## 📌 Development Highlights

This project demonstrates practical experience with:

- Full-stack MERN development
- React component architecture
- React Router
- REST API development
- Express.js backend
- MongoDB integration
- Mongoose schemas
- CRUD operations
- Backend validation
- Frontend validation
- Role-based dashboards
- File upload handling
- Cloudinary integration
- Supabase Storage integration
- Multer middleware
- Responsive UI design
- Git and GitHub
- Postman API testing

## 🌟 Why NIELIT_MERN?

Traditional university management can involve multiple disconnected systems and manual processes.

NIELIT_MERN aims to bring important services together into one centralized digital platform.

**BEFORE**

```
Students  → Multiple Systems
Teachers  → Manual Processes
Admin     → Separate Records
```

**AFTER**

```
                    NIELIT_MERN
                         │
          ┌──────────────┼──────────────┐
          │              │              │
       Students       Teachers        Admin
          │              │              │
          └──────────────┼──────────────┘
                         │
                  Centralized ERP
```

## 🎯 Project Goals

The long-term goal of NIELIT_MERN is to create a modern digital university ecosystem that connects:

```
Students
   │
   ├── Academic Services
   ├── Fees
   ├── Library
   ├── Timetable
   └── Notices

Teachers
   │
   ├── Assignments
   ├── Notices
   ├── Timetable
   └── Academic Management

Admins
   │
   ├── User Management
   ├── Academic Management
   ├── Fees
   ├── Library
   └── System Administration
```

## 👨‍💻 Developer

**Prateek Dhar Dwivedi**

B.Tech CSE — Artificial Intelligence & Machine Learning

**Interests**

- 🤖 Artificial Intelligence
- 🧠 Machine Learning
- 💻 Full-Stack Development
- 🌐 Web Development
- 🎨 UI/UX
- ⚙️ Software Engineering

## 🔗 Live Link

[View NIELIT_MERN](https://nielit-mern-rho.vercel.app/)

**GitHub**

[github.com/Prateek-Dhar-Dwivedi](https://github.com/Prateek-Dhar-Dwivedi)

## 🔗 Repository

[View NIELIT_MERN on GitHub](https://github.com/Prateek-Dhar-Dwivedi/NIELIT_MERN)

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/your-feature
```

3. Make your changes
4. Commit

```bash
git add .
git commit -m "Add new feature"
```

5. Push

```bash
git push origin feature/your-feature
```

6. Open a Pull Request

Describe your changes and submit the Pull Request.

## ⭐ Support

If you like this project, consider giving the repository a Star ⭐ on GitHub.

Your support helps motivate continued development.

## 📄 License

This project is developed for educational and academic purposes.

<p align="center">

🎓 Empowering Education Through Technology

<strong>Built with ❤️ using the MERN Stack</strong>

<br><br>

<sub>© 2026 NIELIT_MERN — Prateek Dhar Dwivedi</sub>

</p>
