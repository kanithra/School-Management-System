 🏫 School Management Mini System

A full-stack web application to manage basic school operations — students and task/assignment management — built with the MERN stack.

---

 Features Implemented


 🔐 Authentication
- Admin registration and login
- JWT-based authentication
- Protected routes (only logged-in admin can access dashboard)
- Automatic redirect to login if not authenticated

 👨‍🎓 Student Management
- Add new students (name, email, class, roll number, phone, address)
- Edit existing student details
- Delete students (with confirmation)
- View all students in a table
- Search students by name, class, or roll number

 📋 Task / Assignment Management
- Assign tasks/homework to specific students
- Include subject, due date, and description
- Mark tasks as completed
- Edit task details
- Delete tasks
- Filter tasks by status (All / Pending / Completed)
- View all tasks with assigned student info

 📊 Dashboard
- Overview stats (total students, total tasks, pending, completed)
- Recent students list
- Recent tasks list
- Quick navigation links

---
 📸 Screenshots

 🔐 Login Page
![Login](./screenshots/Login.png)

 📝 Register Page
![Register](./screenshots/Register.png)

 📊 Dashboard
![Dashboard](./screenshots/Dashboard.png)

 👨‍🎓 Students Page
![Students](./screenshots/Students.png)

 📋 Tasks Page
![Tasks](./screenshots/Tasks.png)

---

 🛠 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, React Router v6           |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB with Mongoose               |
| Auth       | JWT (jsonwebtoken) + bcryptjs       |
| HTTP       | Axios                               |
| Alerts     | React Toastify                      |

---

 📁 Project Structure

```
school-management/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js  # Login, Register, Profile
│   │   │   ├── studentController.js # CRUD for students
│   │   │   └── taskController.js  # CRUD for tasks
│   │   ├── middleware/
│   │   │   └── authMiddleware.js  # JWT verification
│   │   ├── models/
│   │   │   ├── User.js            # Admin user schema
│   │   │   ├── Student.js         # Student schema
│   │   │   └── Task.js            # Task schema
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── studentRoutes.js
│   │   │   └── taskRoutes.js
│   │   └── server.js              # Express app entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── context/
    │   │   └── AuthContext.js     # Global auth state
    │   ├── pages/
    │   │   ├── LoginPage.js
    │   │   ├── RegisterPage.js
    │   │   ├── DashboardPage.js
    │   │   ├── StudentsPage.js
    │   │   └── TasksPage.js
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── services/
    │   │   └── api.js             # Axios API calls
    │   ├── App.js                 # Routes setup
    │   ├── index.js
    │   └── index.css              # Global styles
    └── package.json
```

---

 ⚙️ Setup Instructions

 Prerequisites
- Node.js (v16 or above)
- MongoDB (local or MongoDB Atlas)
- npm

---

 1. Clone the Repository
```bash
git clone https://github.com/kanithra/School-Management-System.git
cd school-management
```

---

 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/school-management
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
```

> For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

Start the backend server:
```bash
npm run dev     # Development (with nodemon)
# OR
npm start       # Production
```

Backend runs at: `http://localhost:5000`

---

 3. Frontend Setup

```bash
cd ../frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

 4. Using the App

1. Open `http://localhost:3000`
2. Click **Register** to create an admin account
3. Login with your credentials
4. You will be redirected to the **Dashboard**
5. Use the **Students** page to add/manage students
6. Use the **Tasks** page to assign and track homework

---

 🔌 API Endpoints

 Auth
| Method | Endpoint             | Description          |
|--------|----------------------|----------------------|
| POST   | /api/auth/register   | Register admin       |
| POST   | /api/auth/login      | Login admin          |
| GET    | /api/auth/profile    | Get logged-in user   |

 Students (Protected)
| Method | Endpoint             | Description          |
|--------|----------------------|----------------------|
| GET    | /api/students        | Get all students     |
| GET    | /api/students/:id    | Get student by ID    |
| POST   | /api/students        | Create student       |
| PUT    | /api/students/:id    | Update student       |
| DELETE | /api/students/:id    | Delete student       |

 Tasks (Protected)
| Method | Endpoint                       | Description           |
|--------|--------------------------------|-----------------------|
| GET    | /api/tasks                     | Get all tasks         |
| GET    | /api/tasks/student/:studentId  | Get tasks by student  |
| POST   | /api/tasks                     | Create/assign task    |
| PUT    | /api/tasks/:id                 | Update task           |
| PATCH  | /api/tasks/:id/complete        | Mark task complete    |
| DELETE | /api/tasks/:id                 | Delete task           |

---

 💡 Example Flow

1. Admin registers and logs in
2. Navigates to **Students** → Adds student: *Rahul, Class 10, Roll No: 2026001*
3. Navigates to **Tasks** → Assigns homework: *"Complete Chapter 5 Exercise"* to Rahul, Subject: Maths, Due: 12 April
4. When Rahul submits, admin marks the task as  Completed
5. Dashboard shows updated stats in real time

---

 👤 Author

**Kanithra**  
Full Stack Developer  
Built for Gridaan Technical Round — April 2026
