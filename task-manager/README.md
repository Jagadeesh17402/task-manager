# TaskFlow — Modern Task Management Application

<div align="center">

![TaskFlow Banner](https://via.placeholder.com/800x200/0ea5e9/ffffff?text=TaskFlow+%E2%80%94+Modern+Task+Management)

**A full-stack, production-ready task management suite for educators, teams, and individuals.**

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb)](https://mongodb.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![JWT](https://img.shields.io/badge/Auth-JWT-FB015B?style=flat-square&logo=jsonwebtokens)](https://jwt.io/)

</div>

---

## ✨ Features

### Core Task Management
- ✅ **Full CRUD** — Create, read, update, and delete tasks
- ✅ **Priority Levels** — High, Medium, Low with visual indicators
- ✅ **Status Tracking** — To Do, In Progress, Completed
- ✅ **Due Dates** — With overdue detection and upcoming alerts
- ✅ **Descriptions & Tags** — Rich task details with searchable tags
- ✅ **10 Categories** — Personal, Work, School, Academic, Administrative, Events, Student Support, Health, Finance, Other

### Views
- ✅ **Dashboard** — Overview with stats, charts, and upcoming deadlines
- ✅ **List View** — Filterable, searchable, sortable task list
- ✅ **Kanban Board** — Drag & drop tasks between To Do / In Progress / Done columns
- ✅ **Analytics** — Charts for completion trends, priority breakdown, category stats

### UX & Design
- ✅ **Dark Mode** — Persistent toggle, respects OS preference
- ✅ **Responsive** — Mobile-first, works on all screen sizes
- ✅ **Smooth Animations** — Framer-inspired transitions & micro-interactions
- ✅ **Global Search** — `⌘K` / `Ctrl+K` shortcut for instant task search
- ✅ **Notifications** — Visual badge for overdue/upcoming tasks

### Authentication
- ✅ **JWT Auth** — Secure token-based authentication
- ✅ **Password Hashing** — bcrypt with salt rounds
- ✅ **Protected Routes** — Only authenticated users can access the app
- ✅ **Token Persistence** — Auto-login on page refresh (with verification)

### Extra Features
- ✅ **CSV Export** — Download all tasks as a spreadsheet
- ✅ **Activity Log** — Per-task change history in the database
- ✅ **Rate Limiting** — 100 req/15min per IP on the API
- ✅ **Security Headers** — Helmet.js for HTTP security

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, TailwindCSS 3 |
| **Routing** | React Router v6 |
| **Drag & Drop** | @dnd-kit/core + @dnd-kit/sortable |
| **Charts** | Recharts |
| **HTTP Client** | Axios |
| **Toasts** | react-hot-toast |
| **Backend** | Node.js, Express 4 |
| **Database** | MongoDB + Mongoose |
| **Auth** | JWT + bcryptjs |
| **Security** | Helmet, express-rate-limit |
| **Validation** | express-validator |

---

## 📁 Project Structure

```
task-manager/
├── 📂 frontend/
│   ├── 📂 src/
│   │   ├── 📂 components/
│   │   │   ├── 📂 layout/
│   │   │   │   ├── Sidebar.jsx        # Navigation sidebar
│   │   │   │   └── Header.jsx         # Top bar + global search
│   │   │   ├── 📂 tasks/
│   │   │   │   ├── TaskCard.jsx       # Individual task card
│   │   │   │   ├── TaskModal.jsx      # Create/Edit modal form
│   │   │   │   └── TaskFilters.jsx    # Filter & sort controls
│   │   │   └── 📂 dashboard/
│   │   │       ├── StatsCard.jsx      # Overview stat cards
│   │   │       └── DashboardWidgets.jsx # Progress, deadlines, charts
│   │   ├── 📂 pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── TasksPage.jsx
│   │   │   ├── KanbanPage.jsx
│   │   │   ├── AnalyticsPage.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── 📂 hooks/
│   │   │   ├── useTasks.js            # Task CRUD state management
│   │   │   └── useAnalytics.js        # Dashboard stats
│   │   ├── 📂 context/
│   │   │   ├── AuthContext.jsx        # Global auth state
│   │   │   └── ThemeContext.jsx       # Dark mode toggle
│   │   ├── 📂 utils/
│   │   │   ├── api.js                 # Axios instance + interceptors
│   │   │   └── constants.js           # Categories, priorities, helpers
│   │   └── 📂 styles/
│   │       └── globals.css            # Global Tailwind styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── 📂 backend/
│   ├── 📂 models/
│   │   ├── User.js                    # User schema + password hashing
│   │   └── Task.js                    # Task schema + virtuals
│   ├── 📂 controllers/
│   │   ├── authController.js          # Register, login, profile
│   │   ├── taskController.js          # CRUD, toggle, reorder, export
│   │   └── analyticsController.js     # Dashboard stats aggregation
│   ├── 📂 routes/
│   │   ├── auth.js
│   │   ├── tasks.js
│   │   ├── categories.js
│   │   └── analytics.js
│   ├── 📂 middleware/
│   │   └── auth.js                    # JWT verification middleware
│   ├── 📂 config/
│   │   └── seed.js                    # Sample data seeder
│   ├── server.js                      # Express app entry point
│   ├── .env.example
│   └── package.json
│
├── package.json                       # Root scripts (run both together)
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ ([download](https://nodejs.org/))
- **MongoDB** running locally or a [MongoDB Atlas](https://www.mongodb.com/atlas) URI
- **npm** or **yarn**

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager
```

### 2. Set Up Environment Variables

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_super_secret_key_here_change_this
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

### 3. Install Dependencies

```bash
# Install all (root + backend + frontend)
npm run install:all
```

Or manually:
```bash
npm install                # root
cd backend && npm install  # backend
cd ../frontend && npm install  # frontend
```

### 4. Seed Sample Data (Optional)

Load the Indus International School sample tasks:

```bash
cd backend
node config/seed.js
```

This creates:
- **User:** `priya.sharma@indusschool.edu.in` / `Teacher@123`
- **14 sample tasks** across Academic, Administrative, Events, and Student Support categories

### 5. Run the Application

```bash
# From project root — starts both frontend & backend
npm run dev
```

Or run separately:
```bash
npm run dev:backend   # API on http://localhost:5000
npm run dev:frontend  # App on http://localhost:3000
```

### 6. Open in Browser

```
http://localhost:3000
```

---

## 🔑 Environment Variables Reference

| Variable | Description | Default |
|---|---|---|
| `PORT` | Backend port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/taskflow` |
| `JWT_SECRET` | Secret key for signing JWTs | *(required)* |
| `JWT_EXPIRE` | Token expiry duration | `7d` |
| `FRONTEND_URL` | CORS allowed origin | `http://localhost:3000` |
| `EMAIL_HOST` | SMTP host for email notifications | optional |
| `EMAIL_USER` | SMTP username | optional |
| `EMAIL_PASS` | SMTP password / app password | optional |

---

## 📡 API Reference

### Auth Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create account | ❌ |
| POST | `/api/auth/login` | Sign in | ❌ |
| GET | `/api/auth/me` | Get current user | ✅ |
| PUT | `/api/auth/profile` | Update profile | ✅ |
| PUT | `/api/auth/change-password` | Change password | ✅ |

### Task Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/tasks` | List tasks (with filters) | ✅ |
| POST | `/api/tasks` | Create task | ✅ |
| PUT | `/api/tasks/:id` | Update task | ✅ |
| DELETE | `/api/tasks/:id` | Delete task | ✅ |
| PATCH | `/api/tasks/:id/toggle` | Toggle complete | ✅ |
| PUT | `/api/tasks/reorder` | Reorder (Kanban) | ✅ |
| GET | `/api/tasks/export` | Export CSV | ✅ |

### Query Parameters for GET `/api/tasks`

```
?status=todo|in-progress|completed
?priority=low|medium|high
?category=personal|work|academic|...
?search=search+term
?sortBy=createdAt|dueDate|priority|updatedAt
?sortOrder=asc|desc
?page=1&limit=50
```

---

## 📸 Screenshots

> _Add your screenshots here after running the application_

| Dashboard | Kanban Board |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Kanban](screenshots/kanban.png) |

| Tasks List | Analytics |
|---|---|
| ![Tasks](screenshots/tasks.png) | ![Analytics](screenshots/analytics.png) |

---

## 🎓 Sample Data — Indus International School Hyderabad

The seed script creates realistic tasks for a school context:

**Academic Tasks:**
- Prepare IB Physics HL lesson plan for Wave Mechanics
- Grade IB Math AA SL internal assessments
- Upload student performance report

**Administrative Tasks:**
- Schedule parent-teacher meeting for Grade 10
- Prepare timetable for IB DP Semester 2
- Submit monthly academic progress report

**School Events:**
- Organize Science Exhibition 2026
- Prepare IB curriculum workshop presentation
- Arrange lab equipment for physics practical

**Student Support:**
- Review extended essay drafts
- Conduct doubt-clearing session for Grade 12
- Mentor IYPT competition student

---

## 🔒 Security Features

- **JWT Authentication** — Stateless, signed tokens
- **Password Hashing** — bcrypt with 12 salt rounds
- **Rate Limiting** — 100 requests per 15 minutes per IP
- **Helmet.js** — Sets secure HTTP headers (CSP, HSTS, etc.)
- **CORS** — Restricted to specified frontend origin
- **Input Validation** — express-validator on all endpoints
- **Authorization** — All task routes check user ownership

---

## 🌙 Dark Mode

Dark mode is persistent across sessions and respects the OS preference on first load. Toggle via:
- Sidebar → Dark Mode / Light Mode button
- Settings page toggle

---

## 📦 Deployment

### Backend (Railway / Render / Heroku)

1. Set environment variables in your hosting dashboard
2. Set `MONGODB_URI` to your Atlas connection string
3. Deploy the `/backend` folder
4. Entry point: `node server.js`

### Frontend (Vercel / Netlify)

1. Build: `cd frontend && npm run build`
2. Output directory: `frontend/dist`
3. Set `VITE_API_URL` env var to your deployed backend URL

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — free to use for personal and commercial projects.

---

<div align="center">
  <p>Built with ❤️ for educators and productivity enthusiasts</p>
  <p>⭐ Star this repo if it helped you!</p>
</div>
