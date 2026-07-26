# LeadDesk Mini - Production-Quality Lead Management Application

**LeadDesk Mini** is a full-stack, modular, and responsive enterprise lead management application. It features a modern public SaaS landing page with real-time lead capture, and a secured Admin Portal with real-time analytics, pipeline status management, full-text search, filtering, CSV export, dark mode, and multi-container Docker support.

---

## 🚀 Key Features

### Public Website
- **Modern Landing Page**: Hero, Core Features, About Us, Contact Details, and Interactive Lead Form.
- **Lead Submission Form**: Real-time client-side validation for Name (>= 3 chars), Email format, Budget dropdown, and Message (>= 10 chars).
- **Budget Categories**: `Under $1000`, `$1000-$5000`, `$5000-$10000`, `Above $10000`.

### Admin Authentication & Security
- **JWT Token Authentication**: Secure token generation via JJWT and Spring Security filter chain.
- **Protected Routes**: Unauthenticated users trying to access `/admin` are automatically redirected to `/admin/login`.
- **Pre-seeded Admin Account**: `admin@example.com` / `password123` with quick auto-fill demo button.
- **BCrypt Password Encryption**: All credentials hashed in database.

### Admin Dashboard
- **Analytics KPI Cards**: Real-time counter cards for Total Leads, New Leads, Contacted Leads, and Closed Leads.
- **Instant Full-Text Search**: Search by Name, Email, or Message powered by custom JPA queries.
- **Pipeline Status Filtering**: Filter leads by `ALL`, `NEW`, `CONTACTED`, or `CLOSED`.
- **Inline Status Toggle**: Immediately update status in database with instant UI reflection & success toast.
- **Delete Confirmation Modal**: Accessible modal confirmation dialog prior to permanent record deletion.
- **CSV Export**: One-click export of lead records based on current search & filter selections.
- **Auto-Refresh**: Optional automated background data polling every 15 seconds.
- **Responsive Dark Mode**: Smooth dark theme toggle powered by Tailwind CSS.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v7
- **HTTP Client**: Axios with Request & Response Interceptors
- **Icons**: Lucide React

### Backend
- **Framework**: Spring Boot 3.4.1 (Java 21)
- **Security**: Spring Security + JWT (JJWT 0.12.6) + BCrypt
- **Persistence**: Spring Data JPA + Hibernate
- **Validation**: Jakarta Bean Validation (`@Valid`, `@NotBlank`, `@Size`, `@Email`)
- **Utility**: Lombok

### Database
- **Database**: MySQL 8.0 (with H2 fallback support)
- **Initialization**: `schema.sql` and `data.sql`

### Deployment & Containerization
- Multi-stage Dockerfiles for both Frontend (Nginx) and Backend (OpenJDK 21).
- Unified `docker-compose.yml` orchestrating MySQL, Backend, and Frontend containers.

---

## 📋 Prerequisites

Before running locally, ensure you have installed:
- **Java Development Kit (JDK) 21** or higher
- **Node.js v20.x** or higher & `npm`
- **Maven 3.9.x** (or use system Maven)
- **MySQL 8.0** server (if running locally without Docker)
- **Docker Desktop** (optional, for containerized run)

---

## 📁 Repository Structure

```
LeadDesk/
├── frontend/                # React 19 Vite application
│   ├── src/                 # Components, Pages, Services, Contexts
│   ├── Dockerfile           # Nginx production build
│   └── vite.config.js
├── backend/                 # Spring Boot 3 Java service
│   ├── src/                 # Controller, Service, Repository, Security, Entity, DTO
│   ├── pom.xml
│   └── Dockerfile
├── docker-compose.yml       # Production container orchestration
├── schema.sql               # Database DDL script
├── data.sql                 # Seed data script
├── .env.example             # Environment variable template
├── API_DOCUMENTATION.md     # Full API specification
├── FOLDER_STRUCTURE.md      # Detailed folder layout
└── README.md
```

---

## ⚙️ Environment Variables

Copy `.env.example` to create your custom settings if needed:

```env
# Backend Settings
PORT=8080
SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/leaddesk_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=password123
JWT_SECRET=9a8f7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a
JWT_EXPIRATION_MS=86400000

# Frontend Settings
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## 🛢️ Database Setup (Local MySQL)

1. Open your MySQL client (e.g. MySQL Workbench or CLI) and run:
   ```sql
   CREATE DATABASE IF NOT EXISTS leaddesk_db;
   ```
2. The Spring Boot backend automatically runs `schema.sql` and `data.sql` on startup to set up tables and seed initial data.

---

## 🏃 Running Locally (Development Mode)

### Step 1: Start the Backend Service
1. Navigate to the `backend/` folder:
   ```bash
   cd backend
   ```
2. Build and run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
   *The backend server will start at `http://localhost:8080`.*

### Step 2: Start the Frontend Application
1. Open a new terminal window and navigate to the `frontend/` folder:
   ```bash
   cd frontend
   ```
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend application will start at `http://localhost:5173`.*

---

## 🐳 Running with Docker Compose (Recommended)

To launch the complete stack (MySQL + Spring Boot Backend + Nginx Frontend) with a single command:

1. Ensure Docker Desktop is running.
2. From the project root directory, run:
   ```bash
   docker-compose up --build -d
   ```
3. Access the applications:
   - **Frontend Public & Admin Portal**: `http://localhost`
   - **Backend REST API**: `http://localhost:8080/api`
   - **MySQL Database**: `localhost:3306`

4. To stop containers:
   ```bash
   docker-compose down
   ```

---

## 🔑 Admin Credentials

To access the Admin Dashboard at `/admin`:

- **Email**: `admin@example.com`
- **Password**: `password123`

*(You can click the "Auto-fill Credentials" button on the login screen for instant demo access).*

---

## 🧪 Postman Collection & Testing

A complete Postman collection is included in the project root: `postman_collection.json`.

1. Import `postman_collection.json` into Postman.
2. Execute **Admin Login** to retrieve a JWT token.
3. Copy the token into the `jwtToken` collection variable.
4. Test all protected CRUD, search, filter, and CSV export endpoints.

---

## 📄 License & Credits

Built as a production-quality reference architecture for modern Lead Management Systems.
