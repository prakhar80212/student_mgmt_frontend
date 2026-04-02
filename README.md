# 🎓 StudentHub — JWT Auth & Role-Based Student Management

A full-stack student management portal with **JWT authentication**, **role-based access control**, and a polished React UI. Built with **FastAPI**, **PostgreSQL**, and **React + Vite**.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔐 Authentication | JWT access + refresh tokens, bcrypt password hashing |
| 👥 Role-Based Access | `admin` (view + edit) · `user` (view only) |
| 🎓 Student CRUD | Create, read, update, delete student records (admin only) |
| 🔄 Token Refresh | Silent token rotation via Axios interceptor |
| 📱 Responsive UI | Mobile-first design with a collapsible sidebar |
| 🌱 Auto-seeding | Demo users & 5 student records seeded on first run |
| 📖 API Docs | Interactive Swagger UI at `/docs` |

---

## 🧑‍💻 Demo Credentials

| Role | Email | Password |
|---|---|---|
| Admin | `admin@demo.com` | `Admin@123` |
| Normal User | `user@demo.com` | `User@123` |

> Both accounts are seeded automatically on first startup. Quick-fill buttons are available on the login page.

---

## 🗂️ Project Structure

```
student-mgmt/
├── backend/               # FastAPI application
│   ├── main.py            # App entrypoint & CORS
│   ├── database.py        # SQLAlchemy engine + session
│   ├── models.py          # ORM models (User, Student)
│   ├── schemas.py         # Pydantic request/response schemas
│   ├── auth_utils.py      # JWT encode/decode + dependencies
│   ├── seed.py            # Demo data seeder
│   ├── routers/
│   │   ├── auth.py        # /api/auth  – signup, login, refresh, me
│   │   ├── students.py    # /api/students – CRUD
│   │   └── users.py       # /api/users – admin user list
│   ├── requirements.txt
│   └── render.yaml        # Render deployment config
│
└── frontend/              # React + Vite application
    ├── src/
    │   ├── api/index.js   # Axios instance + typed helpers
    │   ├── context/       # AuthContext (session management)
    │   ├── components/    # Layout with sidebar
    │   └── pages/         # Login, Signup, Dashboard, Students, Users
    ├── tailwind.config.js
    ├── vite.config.js
    └── vercel.json        # Vercel deployment config
```

---

## 🚀 Local Setup

### Prerequisites
- Python ≥ 3.11
- Node.js ≥ 18
- PostgreSQL running locally (or use a free cloud instance)

---

### 1 · Backend

```bash
cd backend

# Create virtual environment
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env → set DATABASE_URL, SECRET_KEY, REFRESH_SECRET_KEY

# Create the PostgreSQL database
psql -U postgres -c "CREATE DATABASE student_mgmt;"

# Start the server (tables + seed data created automatically)
uvicorn main:app --reload
```

The API is now live at **http://localhost:8000**
Interactive docs: **http://localhost:8000/docs**

---

### 2 · Frontend

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# For local dev, no changes needed (Vite proxies /api to localhost:8000)

# Start dev server
npm run dev
```

The app is now live at **http://localhost:5173**

---

## 📡 API Endpoints

### Auth  `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/signup` | ❌ | Register a new user |
| `POST` | `/login` | ❌ | Login → returns JWT pair |
| `POST` | `/refresh?token=<rt>` | ❌ | Refresh access token |
| `GET` | `/me` | ✅ Any | Get current user profile |

### Students  `/api/students`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/` | ✅ Any | List all students |
| `GET` | `/{id}` | ✅ Any | Get student by ID |
| `POST` | `/` | ✅ Admin | Create a new student |
| `PATCH` | `/{id}` | ✅ Admin | Update student fields |
| `DELETE` | `/{id}` | ✅ Admin | Delete a student |

### Users  `/api/users`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/` | ✅ Admin | List all registered users |

### Request / Response Examples

**POST `/api/auth/login`**
```json
// Request
{ "email": "admin@demo.com", "password": "Admin@123" }

// Response
{
  "access_token": "eyJhbGci...",
  "refresh_token": "eyJhbGci...",
  "token_type": "bearer",
  "user": { "id": 1, "name": "Admin User", "email": "admin@demo.com", "role": "admin" }
}
```

**PATCH `/api/students/1`** *(admin only)*
```json
// Request (Authorization: Bearer <access_token>)
{ "gpa": 9.5, "semester": 7 }

// Response → full updated StudentOut schema
```

---

## ☁️ Deployment

### Backend → Render

1. Push the `backend/` folder to a GitHub repository.
2. Create a new **Web Service** on [render.com](https://render.com).
3. Connect your repo; Render auto-detects `render.yaml`.
4. A free PostgreSQL instance is provisioned automatically.
5. Copy the deployed URL (e.g. `https://student-mgmt-api.onrender.com`).

### Frontend → Vercel

1. Push the `frontend/` folder to GitHub.
2. Import the repo on [vercel.com](https://vercel.com).
3. Set the environment variable:
   ```
   VITE_API_URL = https://student-mgmt-api.onrender.com/api
   ```
4. Deploy — Vercel handles the build and SPA routing automatically.

---

## 🔒 Security Design

- **Passwords** are hashed with bcrypt (cost factor 12) — never stored in plain text.
- **Access tokens** expire in 30 minutes; **refresh tokens** in 7 days.
- **Role enforcement** happens server-side via FastAPI `Depends()` — the frontend UI differences are UX only.
- **CORS** is configured; tighten `allow_origins` to your frontend domain in production.
- All secrets are loaded from environment variables — never hardcoded.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | FastAPI, SQLAlchemy 2, Alembic |
| Auth | python-jose (JWT), passlib (bcrypt) |
| Database | PostgreSQL (psycopg2) |
| Frontend | React 18, React Router 6, Axios |
| Styling | Tailwind CSS, Lucide React |
| Deployment | Render (API + DB), Vercel (Frontend) |
