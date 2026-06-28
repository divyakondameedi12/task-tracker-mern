# ⚡ TaskFlow — MERN Task Tracker

A full-stack Task Tracker Web Application built with the MERN stack (MongoDB, Express.js, React, Node.js).

**Live Demo:** [your-app.vercel.app](#)  
**Backend API:** [your-api.onrender.com](#)

---

## ✨ Features

### Core (Mandatory)
- ✅ **Full CRUD** — Create, View, Update & Delete tasks
- ✅ **Form Validation** — Client-side + server-side with user-friendly error messages
- ✅ **REST API** — Clean Express.js routes with proper HTTP methods & status codes
- ✅ **MongoDB Integration** — Mongoose models with schema validation & indexing
- ✅ **Responsive UI** — Mobile-first design, works on all screen sizes
- ✅ **Dynamic Updates** — No page refresh required for any action
- ✅ **Deployed** — Frontend on Vercel, Backend on Render

### Bonus Features
- 🔍 **Search** — Real-time search across task titles and descriptions
- 🎯 **Filtering** — Filter by status (todo/in-progress/completed) and priority (low/medium/high)
- 📊 **Sorting** — Sort by newest, oldest, due date, priority, or title
- 📈 **Dashboard Stats** — Live stats: total, todo, in-progress, completed, high priority
- 📉 **Progress Bar** — Visual completion percentage
- 🏷️ **Tags** — Comma-separated tags on each task
- 📅 **Due Dates** — With overdue & due-today indicators
- 🔔 **Toast Notifications** — Feedback on every action
- ⌨️ **Keyboard Support** — Escape to close modals
- 🌙 **Dark Mode** — Beautiful dark UI by default
- ♿ **Accessibility** — ARIA labels, keyboard navigation, focus states
- 🌈 **Priority Badges** — Color-coded high/medium/low priority
- 🔄 **Quick Status Toggle** — Change status directly from task card

---

## 🛠️ Tech Stack

| Layer      | Technology             |
|------------|------------------------|
| Frontend   | React 18 + Vite        |
| Styling    | Pure CSS (custom design system) |
| Backend    | Node.js + Express.js   |
| Database   | MongoDB + Mongoose     |
| Deployment | Vercel (FE) + Render (BE) |
| Fonts      | Inter + Space Grotesk  |

---

## 📁 Project Structure

```
task-tracker/
├── backend/
│   ├── models/
│   │   └── Task.js          # Mongoose schema
│   ├── routes/
│   │   └── tasks.js         # REST API routes
│   ├── server.js            # Express app entry
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── TaskCard.jsx  # Individual task display
    │   │   ├── TaskForm.jsx  # Create/Edit form with validation
    │   │   ├── FilterBar.jsx # Search, filter, sort controls
    │   │   ├── StatsBar.jsx  # Dashboard statistics
    │   │   └── Modal.jsx     # Reusable modal wrapper
    │   ├── hooks/
    │   │   └── useTasks.js   # Custom React hook for API state
    │   ├── utils/
    │   │   └── api.js        # API utility functions
    │   ├── App.jsx           # Root component
    │   ├── index.css         # Global styles
    │   └── main.jsx          # Entry point
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🌐 API Endpoints

| Method | Endpoint                  | Description              |
|--------|---------------------------|--------------------------|
| GET    | `/api/tasks`              | Get all tasks (filter/sort/search/paginate) |
| GET    | `/api/tasks/stats`        | Get dashboard statistics |
| GET    | `/api/tasks/:id`          | Get single task          |
| POST   | `/api/tasks`              | Create new task          |
| PUT    | `/api/tasks/:id`          | Update task (full)       |
| PATCH  | `/api/tasks/:id/status`   | Quick status update      |
| DELETE | `/api/tasks/:id`          | Delete task              |

### Query Parameters for GET `/api/tasks`
| Param    | Values                            | Description       |
|----------|-----------------------------------|-------------------|
| status   | `todo`, `in-progress`, `completed`| Filter by status  |
| priority | `low`, `medium`, `high`           | Filter by priority|
| search   | any string                        | Search title/desc |
| sortBy   | `newest`, `oldest`, `due-asc`, `due-desc`, `priority`, `title` | Sort order |
| page     | number                            | Pagination        |
| limit    | number                            | Results per page  |

---

## 🚀 Deployment Guide

### Step 1 — MongoDB Atlas (Database)

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) → Create free account
2. Create a **free M0 cluster** (any region)
3. Under **Database Access** → Add user with password → note the username and password
4. Under **Network Access** → Add IP `0.0.0.0/0` (allow all)
5. Click **Connect** → **Connect your application** → copy the connection string
6. Replace `<password>` in the string with your actual password

### Step 2 — Deploy Backend on Render

1. Go to [render.com](https://render.com) → Sign up with GitHub
2. New → **Web Service** → connect your GitHub repo
3. Set **Root Directory** to `backend`
4. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. Add Environment Variables:
   ```
   MONGO_URI = your_atlas_connection_string
   PORT = 5000
   FRONTEND_URL = https://your-app.vercel.app  (add after step 3)
   ```
6. Click **Create Web Service** — wait for deploy (~2 min)
7. Copy your Render URL: `https://your-app-name.onrender.com`

### Step 3 — Deploy Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) → Sign up with GitHub
2. New Project → Import your repo
3. Set **Root Directory** to `frontend`
4. Add Environment Variable:
   ```
   VITE_API_URL = https://your-app-name.onrender.com/api
   ```
5. Click **Deploy** — done in ~1 min!
6. Copy your Vercel URL and update `FRONTEND_URL` in Render

---

## 💻 Local Development

### Prerequisites
- Node.js 18+
- MongoDB (local) or MongoDB Atlas URI

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MONGO_URI
npm run dev
# Runs on http://localhost:5000
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env: VITE_API_URL=http://localhost:5000/api
npm run dev
# Runs on http://localhost:3000
```

---

## 📝 Environment Variables

### Backend `.env`
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/tasktracker
FRONTEND_URL=https://your-frontend.vercel.app
```

### Frontend `.env`
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## 👩‍💻 Author

**Divya Kondameedi**  
B.Tech AI & ML, KITS Huzurabad  
[GitHub](https://github.com/divyakondameedi12) | [LinkedIn](https://linkedin.com/in/divya-kondameedi-36305530a)
