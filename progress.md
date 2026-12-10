# MarketPulse – Complete Project Progress & Review Guide

**Project Name:** MarketPulse – AI-Powered B2B Sales & Marketing Intelligence Platform  
**Tagline:** *Build. Analyze. Prioritize. Convert.*  
**Repository:** https://github.com/26Naitik/MarketPulse (Branch: `main`)  
**Current Verified Completion:** **40%** (Phases 1–4 Foundations + Company Management Module; Live MongoDB Atlas Pending)  
**Target Audience:** College Project Review & Viva Preparation

---

## 1. Project Introduction — What is MarketPulse?

**MarketPulse** is a Business-to-Business (B2B) sales and marketing intelligence web application built using the **MERN stack** (MongoDB, Express.js, React.js, Node.js). It is inspired by **Demandbase**, a real-world Account-Based Marketing (ABM) and Go-To-Market (GTM) platform.

In simple words, MarketPulse helps a company that sells products to other businesses (B2B) do four things in one place:
1. **Store** target customer companies and their decision-makers (contacts).
2. **Track** which companies are showing interest (through website visits and leads).
3. **Prioritize** interested companies using a Buying Intent Score (0 to 100).
4. **Convert** high-interest prospects into paying customers through sales follow-ups and targeted marketing campaigns.

This is a college-level educational implementation focused on clean full-stack architecture rather than copying every commercial feature of Demandbase.

---

## 2. Problem Statement — What Problem Are We Solving?

Imagine a software company that sells **ERP software to jewellery businesses** (jewellery manufacturers, wholesalers, and retailers). Without a system like MarketPulse, the company faces six practical problems:

1. **Scattered Company Data:** There is no central database of potential jewellery business customers.
2. **No Visibility into Buyer Interest:** The team cannot tell which companies are actively visiting their product or pricing pages.
3. **Weak Lead Prioritization:** Sales representatives waste time calling cold companies instead of focusing on buyers who are already interested.
4. **Manual Follow-Ups:** Sales reps struggle to track lead stages (New → Contacted → Qualified → Proposal → Negotiation → Converted/Lost) and follow-up tasks.
5. **Unfocused Campaigns:** Marketing managers cannot filter target companies by industry, city, company size, and buying intent before running promotions.
6. **No Management Dashboard:** Managers lack a single screen showing conversion rates, revenue pipeline, and team performance.

---

## 3. Proposed Solution — How Does MarketPulse Solve It?

MarketPulse solves these problems through a centralized web platform with **role-based access** and **8 integrated modules**:
- **Centralized Account & Contact Directory:** Stores target companies and their contacts in MongoDB.
- **Role-Based Workspaces:** Gives Admins, Sales Managers, Sales Representatives, and Marketing Managers access only to what they need.
- **Lead Pipeline & Task Tracking:** Tracks sales deals through 7 stages and reminds reps about follow-ups.
- **Website Activity & Buying Intent Engine (Planned in Phase 6):** Captures visitor actions from a demonstration ERP website and scores buyer interest automatically on the backend.
- **Targeted Campaigns & Live Analytics (Planned in Phases 7–8):** Filters high-intent accounts for campaigns and visualizes business KPIs using MongoDB aggregations.

---

## 4. Technology Stack

We selected the **MERN stack** because it uses **JavaScript and JSON across all layers** (browser, server, and database), making development and explanation clean and consistent for a B.Tech project.

### A. Technologies Implemented So Far

| Technology | Layer | What It Does & Why We Selected It |
| :--- | :--- | :--- |
| **React.js (v18)** | Frontend | Builds a fast Single-Page Application (SPA) with reusable UI components. |
| **Vite (v7)** | Frontend Build Tool | Starts the local dev server in under a second and creates optimized production bundles. |
| **Tailwind CSS (v3)** | Frontend Styling | Utility-first CSS framework for clean, responsive layouts without writing huge CSS files. |
| **React Router DOM (v6)** | Frontend Routing | Handles page navigation (`/login`, `/dashboard`, `/companies`) and protected routes without full-page reloads. |
| **Axios** | HTTP Client | Sends REST API requests to Express and automatically attaches the `Bearer <JWT>` header using an interceptor (`api.js`). |
| **Node.js (v24) & Express.js (v4)** | Backend | Runs JavaScript on the server and provides clean REST routing, middleware, and centralized error handling. |
| **MongoDB & Mongoose (v8)** | Database & ODM | Stores flexible JSON-like documents; Mongoose adds schemas, required-field validation, enums, timestamps, and indexes. |
| **jsonwebtoken (JWT)** | Authentication | Creates signed stateless tokens after login so the backend verifies who the user is on every request. |
| **bcrypt** | Password Security | One-way password hashing with salt (`genSalt(10)`) so plain-text passwords are never stored or returned. |
| **dotenv & cors** | Server Config | Loads secrets safely from `.env` and allows requests from our React origin (`http://localhost:5173`). |

### B. Planned Technologies (NOT IMPLEMENTED YET)

| Technology | Planned Phase | Purpose |
| :--- | :---: | :--- |
| **Recharts or Chart.js** | Phase 8 | Interactive analytics charts on the Dashboard (`Leads by status`, `Companies by industry`, etc.). |
| **Socket.IO (Server & Client)** | Phase 9 | Real-time push notifications when high-intent accounts or assigned leads occur. |
| **Multer** | Optional / Phase 6+ | File upload handling where applicable (such as brochure or document uploads). |
| **Optional AI Extensions** | Post-Core (Optional) | AI account summaries, natural language search, and AI campaign copy—strictly optional after Phase 10. |

---

## 5. Project Architecture

MarketPulse uses a **3-Tier Client–Server Architecture**:

1. **Presentation Tier (React Frontend in `frontend/`):** Displays pages, validates forms, stores the JWT or local demo flag, and sends API calls via Axios.
2. **Application Tier (Express Backend in `backend/`):** Receives HTTP requests, verifies JWT tokens (`protect`) and roles (`authorizeRoles`), runs business logic in controllers/services, and sends JSON responses.
3. **Data Tier (MongoDB via Mongoose):** Stores the 9 collections and enforces schema rules and indexes.

```mermaid
flowchart LR
    UI["React + Vite Frontend (frontend/)"]
    AUTH["Express Auth and Role Middleware (authMiddleware, roleMiddleware)"]
    CTRL["Express Controllers (authController, userController, companyController)"]
    DB[("MongoDB Database (9 Mongoose Models)")]
    DEMO["Demo ERP Website (PLANNED - Phase 6)"]

    UI -- "HTTP REST JSON + Bearer JWT (Axios)" --> AUTH
    AUTH --> CTRL
    CTRL <--> DB
    DEMO -. "Planned: POST /api/activities" .-> CTRL
```

**Flowchart Explanation:**  
When a user interacts with the React frontend, Axios sends an HTTP request to the Express backend with their JWT token. Express first runs authentication and role-check middleware. If authorized, the controller reads or writes data in MongoDB via Mongoose and returns JSON back to React. The dotted line shows the Demonstration ERP Website planned for Phase 6, which will send visitor activity events to the backend.

---

## 6. Database Design (All 9 Collections)

All **9 Mongoose schemas** have been designed and implemented inside `backend/models/` with `{ timestamps: true }` and query indexes.

| # | Collection (`Model`) | File | Responsibility | Implementation Status |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Users** (`User`) | `backend/models/User.js` | User credentials, `bcrypt` password hash, and 4 roles | Schema + Auth/User Controllers Implemented |
| 2 | **Companies** (`Company`) | `backend/models/Company.js` | Target B2B accounts, revenue, size, status, intent score, assigned rep | Schema + Company CRUD Controller Implemented |
| 3 | **Contacts** (`Contact`) | `backend/models/Contact.js` | People inside a company (`companyId` reference) | Schema Ready (**CRUD NOT IMPLEMENTED** — Phase 5) |
| 4 | **Leads** (`Lead`) | `backend/models/Lead.js` | Sales deals across 7 stages (`companyId`, `contactId`, `assignedTo` refs) | Schema Ready (**CRUD NOT IMPLEMENTED** — Phase 5) |
| 5 | **Activities** (`Activity`) | `backend/models/Activity.js` | Tracked website visitor actions & score awarded | Schema Ready (**Tracking NOT IMPLEMENTED** — Phase 6) |
| 6 | **Campaigns** (`Campaign`) | `backend/models/Campaign.js` | Marketing campaigns & target audience filters | Schema Ready (**CRUD NOT IMPLEMENTED** — Phase 7) |
| 7 | **CampaignAccounts** (`CampaignAccount`) | `backend/models/CampaignAccount.js` | Links campaigns to targeted companies (`campaignId` + `companyId` unique index) | Schema Ready (**Logic NOT IMPLEMENTED** — Phase 7) |
| 8 | **Tasks** (`Task`) | `backend/models/Task.js` | Follow-up tasks (4 statuses, due date, linked user/company/lead) | Schema Ready (**CRUD NOT IMPLEMENTED** — Phase 9) |
| 9 | **Notifications** (`Notification`) | `backend/models/Notification.js` | Persistent notification records for users | Schema Ready (**Service/Socket.IO NOT IMPLEMENTED** — Phase 9) |

**Key Relationships:**
- One **Company** can have many **Contacts**, **Leads**, **Activities**, and **Tasks** (One-to-Many using `ObjectId` references).
- One **User** can be assigned many **Companies**, **Leads**, **Tasks**, and **Notifications**.
- **Campaigns** and **Companies** have a Many-to-Many relationship connected through **CampaignAccounts**.

---

## 7. User Roles and Permissions

MarketPulse enforces **4 roles** in both `backend/routes/*.js` (using `authorizeRoles`) and `frontend/src/utils/constants.js` + `RoleGuard.jsx`:

| Role | What They Can Do (Current + Planned Scope) |
| :--- | :--- |
| **Admin** | Full access: create/edit/deactivate/delete users, assign roles (`UserManagementPage`), create/edit/delete all companies, and access all modules. |
| **Sales Manager** | View all companies, create/edit companies and assign Sales Representatives, view team reps (`GET /api/users` returns Sales Reps), and monitor sales conversion (Leads planned Phase 5). |
| **Sales Representative** | View **only companies assigned to them** (`assignedTo === req.user._id` in `companyController.js`), and manage their own profile/password. Leads and tasks are planned for Phases 5 and 9. |
| **Marketing Manager** | View companies for campaign selection (Campaign creation and analytics are planned for Phase 7). Blocked from User Management and Company deletion/editing. |

---

## 8. Authentication Workflow

Real authentication is implemented in `backend/controllers/authController.js`, `backend/services/authService.js`, `backend/middleware/authMiddleware.js`, `backend/middleware/roleMiddleware.js`, and `frontend/src/context/AuthContext.jsx`.

1. **Registration (`POST /api/auth/register`):**
   - Validates `name`, `email`, and `password` (minimum 6 characters).
   - `User.js` uses a Mongoose `pre('save')` hook to hash the password with `bcrypt` (`genSalt(10)`).
   - Security rule in `resolveRegistrationRole`: if `Users` is empty (`countDocuments() === 0`), the very first account initializes as `Admin` (avoiding hardcoded admin passwords). All later public signups default to `Sales Representative`.
   - Returns a signed JWT (`generateToken.js`) and safe user details (`formatUserResponse`, never returning the password).
2. **Login (`POST /api/auth/login`):**
   - Queries `User.findOne({ email }).select('+password')` and verifies the password using `user.comparePassword(password)` (`bcrypt.compare`).
   - Checks `user.isActive`; if valid, returns a signed JWT containing `{ id, role }`.
3. **Protected Routes & RBAC:**
   - Frontend stores the token in `localStorage` (`marketpulse_token`). `ProtectedRoute.jsx` redirects unauthenticated visitors to `/login`.
   - Every private API request sends `Authorization: Bearer <token>` via `api.js`.
   - Backend `protect` verifies the JWT signature and loads `req.user`. `authorizeRoles(...roles)` returns `403 Forbidden` if the role is not allowed.

```mermaid
flowchart TD
    A["User submits Register or Login form on React"] --> B["POST /api/auth/register or /api/auth/login"]
    B --> C["authController validates input and hashes or compares password via bcrypt"]
    C --> D{"Valid credentials?"}
    D -- "No" --> E["Return 400 or 401 JSON Error"]
    D -- "Yes" --> F["Sign JWT with JWT_SECRET and return token + user"]
    F --> G["React AuthContext saves token and redirects to /dashboard"]
    G --> H["Future API call sends Authorization: Bearer JWT"]
    H --> I["protect verifies JWT -> authorizeRoles checks role"]
    I -- "Allowed" --> J["Controller executes and returns 200/201 JSON"]
    I -- "Denied" --> K["Return 401 Unauthorized or 403 Forbidden"]
```

**Flowchart Explanation:**  
First, the user logs in or registers, and the backend verifies or hashes the password using `bcrypt`. On success, Express returns a signed JWT. React stores that token and attaches it to future requests, where Express middleware checks both token validity (`401` if invalid) and role permission (`403` if forbidden) before any controller runs.

---

## 9. Company Management Module

Implemented in `backend/controllers/companyController.js`, `backend/routes/companyRoutes.js`, `frontend/src/services/companyService.js`, `frontend/src/pages/CompaniesPage.jsx`, and `frontend/src/pages/CompanyDetailsPage.jsx`:

- **CRUD Operations:**
  - `POST /api/companies` (`Admin`, `Sales Manager`) — validates required fields (`name`, `industry`, `location`) and validates `assignedTo` via `resolveAssignedUser()`.
  - `GET /api/companies/:id` — returns company details plus linked contacts and recent activities (enforces ownership for `Sales Representative`).
  - `PUT /api/companies/:id` (`Admin`, `Sales Manager`) — updates company fields or assigned representative.
  - `DELETE /api/companies/:id` (`Admin` only) — removes a company record.
- **Search, Filters, Sorting & Pagination (`GET /api/companies`):**
  - Search by company name (350ms debounced input on `CompaniesPage.jsx` to reduce API calls).
  - Filter by `industry`, `location`, `companySize` (`Small`/`Medium`/`Large`), and `status` (`Prospect`/`Customer`/`Inactive`).
  - Sort by `intentScore`, `annualRevenue`, `name`, or `createdAt` (`asc`/`desc`).
  - Server-side pagination (`page`, `limit`, returning `total` and `totalPages`).

```mermaid
flowchart LR
    U["User searches, filters, sorts, or changes page in CompaniesPage.jsx"] --> D["350ms Debounce Timer avoids extra calls"]
    D --> API["GET /api/companies?search=&industry=&location=&companySize=&status=&sortBy=&page="]
    API --> MW["protect + Role Scope (Sales Rep sees only assignedTo)"]
    MW --> Q["MongoDB Company.find(query).sort().skip().limit() + countDocuments()"]
    Q --> RES["Returns companies + pagination metadata"]
    RES --> TBL["DataTable + IntentBadge + StatusPill + Next/Prev buttons"]
```

**Flowchart Explanation:**  
Typing in the search box waits 350 ms before calling `GET /api/companies`. The backend applies role filtering (Sales Reps only see their assigned companies), builds the MongoDB query, sorts and paginates on the server, and sends back just that page of records to `DataTable`.

---

## 10. Dashboard

`frontend/src/pages/DashboardPage.jsx` currently behaves in **two strictly separated modes**:

1. **Real Authenticated Mode (when logged in with a backend JWT):**
   - Calls `GET /api/health` to display live backend and MongoDB connection status.
   - Shows the user's real role permissions and active roadmap.
   - Clearly states that **Analytics Charts (8 KPI cards + 6 Recharts charts) are scheduled for Phase 8 (NOT IMPLEMENTED)**. It never shows fake numbers as real database metrics.
2. **Temporary Demo Mode (`DemoDashboardView`, only when `VITE_DEMO_MODE=true` in Vite dev mode):**
   - Displays a warning banner: `SAMPLE / DEMO DATA — Local Demo Mode Only`.
   - Renders sample KPI cards, sample companies, sample leads, sample contacts, sample campaigns, and a sample lead-stage distribution purely from `frontend/src/utils/demoData.js` so we can demonstrate the dashboard look and flow before MongoDB Atlas is connected.

---

## 11. Temporary Demo Login (Local Development Only)

- **Why It Was Created:** Local MongoDB is not installed on this machine and MongoDB Atlas setup was paused, so the student needed a safe way to demonstrate the login flow and dashboard UI without waiting for database setup.
- **Demo Credentials (only active when `VITE_DEMO_MODE=true` in Vite development):**
  - **Email:** `demo@marketpulse.local`
  - **Password:** `Demo@123`
- **How It Works (`demoData.js`, `AuthContext.jsx`, `LoginPage.jsx`):**
  - `IS_DEMO_MODE_ENABLED = import.meta.env.DEV && import.meta.env.VITE_DEMO_MODE === 'true'`.
  - When enabled in dev mode, `LoginPage.jsx` shows an amber **Demo Login (Local Only)** panel. Submitting demo credentials sets `localStorage.setItem('marketpulse_demo_session', 'true')` and sets a local `DEMO_ADMIN_USER` object in `AuthContext` without contacting the backend.
  - Clicking **Logout** clears both `marketpulse_token` and `marketpulse_demo_session`, causing `ProtectedRoute.jsx` to block `/dashboard` and redirect to `/login`.
- **Production Safeguard:** Because `import.meta.env.DEV` is always `false` during `npm run build` (`vite build`), Rollup strips the demo credentials and Demo Login UI from production bundles even if `VITE_DEMO_MODE=true` is set.
- **Limitations & Why It Is Not Real Authentication:**
  - It creates no JWT token, touches no backend middleware, and does not persist to MongoDB.
  - Real pages that fetch from `/api/companies` or `/api/users` (`CompaniesPage`, `UserManagementPage`, `ProfilePage`) still call the real backend and require a live MongoDB connection + real JWT.

---

## 12. Folder Structure

```text
MarketPulse/
├── architecture.md                    # Complete MERN system architecture & diagrams
├── implementationplan.md              # 10-phase development roadmap
├── implementation-progress-report.md  # Technical audit & test evidence log
├── progress.md                        # This beginner-friendly professor review guide
├── .gitignore                         # Ignores node_modules/, .env, dist/, logs
├── backend/
│   ├── .env                           # Local secrets (IGNORED by Git; not pushed)
│   ├── .env.example                   # Safe template with placeholders
│   ├── app.js                         # Express setup, CORS, /api/health, routes, error handler
│   ├── server.js                      # Loads .env, validates JWT_SECRET, calls connectDB(), listens
│   ├── config/db.js                   # Mongoose connection using process.env.MONGO_URI
│   ├── models/                        # All 9 Mongoose schemas (User..Notification)
│   ├── controllers/                   # authController.js, userController.js, companyController.js
│   ├── routes/                        # authRoutes.js, userRoutes.js, companyRoutes.js
│   ├── middleware/                    # authMiddleware.js, roleMiddleware.js, errorMiddleware.js
│   ├── services/                      # authService.js
│   └── utils/                         # constants.js, generateToken.js, validateObjectId.js
└── frontend/
    ├── .env                           # Local VITE_API_URL & VITE_DEMO_MODE (IGNORED by Git)
    ├── .env.example                   # Safe template (VITE_DEMO_MODE=false by default)
    ├── package.json                   # React, Vite, Tailwind, React Router, Axios
    └── src/
        ├── App.jsx                    # Route mapping for all 13 pages + ProtectedRoute/RoleGuard
        ├── context/AuthContext.jsx    # Manages JWT session, demo session, login, register, logout
        ├── services/                  # api.js, authService.js, userService.js, companyService.js
        ├── utils/                     # constants.js, demoData.js
        ├── components/
        │   ├── common/                # AlertBanner, Button, DataTable, FormInput, IntentBadge, LoadingSpinner, Modal, StatusPill
        │   └── layout/                # DashboardLayout, Navbar, Sidebar, ProtectedRoute, RoleGuard
        └── pages/                     # LoginPage, RegisterPage, DashboardPage, ProfilePage, UserManagementPage, CompaniesPage, CompanyDetailsPage, ModulePlaceholderPage
```

---

## 13. Implementation Progress (Evidence-Based: **40%**)

| Phase | Weight | Audited Score | Status & Evidence |
| :-: | :-: | :-: | :--- |
| **1. Requirement Analysis & DB Design** | 10% | **9.0%** | **Completed:** `architecture.md` & `implementationplan.md` verified (standalone wireframe images skipped). |
| **2. Frontend Setup & UI** | 10% | **9.0%** | **Completed (Build Verified):** Vite, React, Tailwind, Router, Layout, 8 reusable components, Demo Mode helper. |
| **3. Backend Setup & 9 Models** | 10% | **7.5%** | **Partially Completed:** Express structure, 9 schemas, error handler, `.env.example`; **MongoDB connection pending Atlas setup**; Multer not added yet. |
| **4. Auth & RBAC (4 Roles)** | 12% | **10.0%** | **Implemented & Mock-Tested:** `bcrypt`, JWT, 4-role RBAC, profile, password change, Admin user CRUD; **live MongoDB E2E pending**. |
| **5. Company, Contact & Lead Mgmt** | 12% | **4.5%** | **Partially Completed:** Company CRUD/search/filter/sort/pagination + UI implemented & mock-tested; **Contacts & Leads CRUD NOT IMPLEMENTED**. |
| **6. Website Tracking & Intent Scoring** | 12% | **0.0%** | **NOT IMPLEMENTED** (no `demo-website/`, no `activityController`, no scoring engine). |
| **7. Marketing Campaigns** | 8% | **0.0%** | **NOT IMPLEMENTED**. |
| **8. Analytics Dashboard (Charts)** | 10% | **0.0%** | **NOT IMPLEMENTED** (Recharts not installed; no aggregation endpoints). |
| **9. Tasks & Socket.IO Notifications** | 8% | **0.0%** | **NOT IMPLEMENTED** (Socket.IO not installed; no task/notification endpoints). |
| **10. Testing & Deployment** | 8% | **0.0%** | **NOT IMPLEMENTED** (offline/mock checks done; live Postman + deployment pending). |
| **Total** | **100%** | **40.0%** | **40% Completed / 60% Remaining** |

---

## 14. Testing Performed (Real Checks vs. Mocked Tests)

### A. Real Tests Passed (No Mocks)
- **Dependency Installation:** `backend/` (`162` packages) and `frontend/` (`154` packages) installed cleanly.
- **Frontend Production Build (`npm --prefix frontend run build`):** Passed (`118` modules transformed, `0` errors).
- **Production Demo Safeguard:** Verified compiled production bundle (`dist/assets/*.js`) contains neither `demo@marketpulse.local` nor `"Demo Login (Local Only)"`, even when `VITE_DEMO_MODE=true` during build.
- **Vite Dev Server & Demo Flow:** Verified live Vite dev server serves `HTTP 200`, `LoginPage` renders Demo Login UI only when `VITE_DEMO_MODE=true`, Demo session renders `SAMPLE / DEMO DATA` on `DashboardPage`, and clearing demo session blocks `/dashboard` via `ProtectedRoute`.
- **Backend App & Schemas:** `require('./app')` and all 9 Mongoose models compile cleanly; `bcrypt.hash` + `bcrypt.compare` verified (`true`).
- **Live Express Core Endpoints:** `/api/health` (`200`), malformed JSON (`400`), unknown route (`404`), missing/invalid JWT (`401`).
- **Git Secret Exclusion:** `git check-ignore -v backend/.env frontend/.env` confirmed both `.env` files are ignored.

### B. Tests Performed Using In-Memory Mocks (Pending Live MongoDB)
- Because no MongoDB instance is running locally yet, Auth, User Management, 4-role RBAC, and Company CRUD/search/filter/sort/pagination HTTP tests (`10/10` checks passing) used mocked in-memory Mongoose methods for `User`, `Company`, `Contact`, and `Activity`.

### C. Tests That Failed / Cannot Run Yet
- **Live Backend Startup (`npm --prefix backend start`):** Fails with `connect ECONNREFUSED 127.0.0.1:27017` because local MongoDB is not installed and MongoDB Atlas `MONGO_URI` has not been entered in `backend/.env` yet.

---

## 15. Current Limitations and Pending Work

1. **MongoDB Atlas Not Connected Yet:** `backend/.env` still points to `mongodb://127.0.0.1:27017/marketpulse`. Live database registration, login, user management, and company CRUD cannot persist until Atlas is configured.
2. **Demo Mode Scope:** Demo Login only populates `DashboardPage` with sample data; clicking `Companies` or `User Management` while backend is offline shows API fetch errors.
3. **Unimplemented Modules (60% remaining):** Contacts CRUD, 7-stage Leads pipeline, Demonstration ERP website, Buying Intent Scoring Engine, Marketing Campaigns, Aggregation Dashboard charts, Follow-up Tasks, Socket.IO Notifications, and Production Deployment.

---

## 16. Next Implementation Roadmap

1. **Step 1 (Immediate):** Paste MongoDB Atlas `MONGO_URI` into `backend/.env`, set `VITE_DEMO_MODE=false` in `frontend/.env`, and run live E2E tests for Auth, Users, and Companies against real MongoDB.
2. **Step 2 (Finish Phase 5):** Build Contact CRUD and 7-stage Lead pipeline APIs + React pages.
3. **Step 3 (Phase 6 — Demo Website & Intent Scoring):** Build the Jewellery ERP demo website and backend Intent Scoring Engine (planned workflow shown below — **NOT IMPLEMENTED YET**):

```mermaid
flowchart LR
    V["Visitor Action on Demo ERP Website (PLANNED)"] --> API["POST /api/activities (NOT IMPLEMENTED)"]
    API --> DUP{"Duplicate in same session?"}
    DUP -- "Yes" --> SKIP["Ignore extra points"]
    DUP -- "No" --> PTS["Add Points: Home +5, Product +10, Pricing +20, Brochure +15, Contact +30, Repeat +10"]
    PTS --> CAP["Normalize max 100 and classify: 0-39 Low, 40-69 Medium, 70-100 High"]
    CAP --> SAVE["Update Company intentScore in MongoDB"]
```

**Flowchart Explanation (Planned Feature):**  
In Phase 6 (not yet implemented), actions on the demonstration ERP website will send events to `POST /api/activities`. The backend will ignore duplicate refreshes in the same session, add activity points capped at 100, and classify the company as Low, Medium, or High Intent.

4. **Step 4 (Phases 7–10):** Campaigns (`CampaignAccounts`) → Aggregation Analytics Dashboard (Recharts) → Tasks & Socket.IO Notifications → Final Postman Suite & Deployment.

---

## 17. How to Run the Project Locally (Windows PowerShell)

### Option A: Run Frontend in Temporary Demo Mode (No MongoDB Needed)
1. Ensure `C:\Users\Lenovo\Desktop\MarketPulse\frontend\.env` contains `VITE_DEMO_MODE=true`.
2. Start the frontend:
   ```powershell
   cd C:\Users\Lenovo\Desktop\MarketPulse\frontend
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173/login` and click **Demo Login** (or use `demo@marketpulse.local` / `Demo@123`).

### Option B: Run Full MERN Stack (Requires MongoDB Atlas URI in `backend/.env`)
1. Put your MongoDB Atlas `MONGO_URI` inside `C:\Users\Lenovo\Desktop\MarketPulse\backend\.env` (keeping the generated `JWT_SECRET`).
2. Set `VITE_DEMO_MODE=false` in `frontend\.env`.
3. Terminal 1 (Backend):
   ```powershell
   cd C:\Users\Lenovo\Desktop\MarketPulse\backend
   npm install
   npm run dev
   ```
4. Terminal 2 (Frontend):
   ```powershell
   cd C:\Users\Lenovo\Desktop\MarketPulse\frontend
   npm install
   npm run dev
   ```

---

## 18. Viva Preparation — Likely Professor Questions & Simple Answers

1. **Q: What problem does MarketPulse solve?**  
   **A:** In B2B sales (like selling ERP software to jewellery companies), teams often lack a central database and don't know which companies are actually interested. MarketPulse centralizes company/contact/lead data and prioritizes high-intent accounts.
2. **Q: Why did you choose the MERN stack?**  
   **A:** React, Express, Node.js, and MongoDB all use JavaScript and JSON, which avoids language switching, simplifies REST API integration, and works naturally for document-based CRM and activity logs.
3. **Q: How is authentication secured in MarketPulse?**  
   **A:** Passwords are hashed using `bcrypt` with a salt before saving in `User.js`, and never returned in API responses (`select: false`). Login returns a signed JWT (`jsonwebtoken`), which `authMiddleware.protect` verifies on every private API request.
4. **Q: What is the difference between Authentication and Authorization (RBAC)?**  
   **A:** Authentication checks *who* the user is (`protect` verifies the JWT). Authorization checks *what* that role can do (`authorizeRoles` restricts endpoints among `Admin`, `Sales Manager`, `Sales Representative`, and `Marketing Manager`).
5. **Q: Why are frontend route guards (`ProtectedRoute`, `RoleGuard`) not enough by themselves?**  
   **A:** Anyone can inspect or bypass browser JavaScript using Postman or DevTools. That is why every private endpoint enforces JWT verification and role checks on the Express backend.
6. **Q: How did you structure your MongoDB relationships?**  
   **A:** We defined 9 collections in `backend/models/` using `ObjectId` references (`ref: 'Company'`, `ref: 'User'`, etc.) instead of duplicating company data inside every contact or lead, plus indexes on frequently filtered fields.
7. **Q: Why use debouncing and server-side pagination on the Companies page?**  
   **A:** Debouncing (350 ms in `CompaniesPage.jsx`) prevents firing an API request on every keystroke, and server-side pagination (`skip` + `limit` in `companyController.js`) avoids loading thousands of database records into the browser at once.
8. **Q: Why is there a Demo Login mode, and is it safe for production?**  
   **A:** Since MongoDB Atlas wasn't configured yet, Demo Login lets us preview the dashboard UI locally with sample data. It checks `import.meta.env.DEV && import.meta.env.VITE_DEMO_MODE === 'true'`, so `vite build` completely strips it out of production builds.
9. **Q: How will the Buying Intent Scoring Engine work when implemented?**  
   **A:** When a visitor views pages or downloads a brochure on the demo ERP site, the backend will prevent duplicate session scoring, sum activity points (+5 to +30), cap at 100, and label companies Low (0–39), Medium (40–69), or High Intent (70–100).
10. **Q: How much of the project is completed right now?**  
    **A:** **40%** is verified: architecture and 10-phase planning, all 9 Mongoose models, React + Tailwind UI foundation, JWT/`bcrypt`/4-role RBAC backend & frontend, Company CRUD with search/filter/sort/pagination, and local Demo Mode. Live MongoDB Atlas connection and Phases 5(Contacts/Leads)–10 remain.

---

## 19. 2–3 Minute Spoken Explanation for Your Professor

> "Good morning Sir/Ma'am. Our project is **MarketPulse**, a B2B Sales and Marketing Intelligence Platform built with the MERN stack, inspired by Demandbase.
>
> To understand the problem, consider a company selling ERP software to jewellery businesses. Normally, their customer records are scattered, sales reps don't know which companies are visiting their pricing page or downloading brochures, and managers don't have a clear pipeline dashboard. MarketPulse solves this by unifying company management, lead tracking, website activity tracking, buying intent scoring, targeted campaigns, and analytics in one platform.
>
> So far, we have completed **40%** of our 10-phase implementation plan. First, we designed the full system architecture (`architecture.md`) and 10-phase roadmap (`implementationplan.md`), including all **9 MongoDB collections** (`Users`, `Companies`, `Contacts`, `Leads`, `Activities`, `Campaigns`, `CampaignAccounts`, `Tasks`, and `Notifications`) implemented as Mongoose schemas in `backend/models/`.
>
> Second, we built our Node.js and Express backend with centralized error handling, `bcrypt` password hashing, stateless JWT authentication, and **Role-Based Access Control** across four roles: Admin, Sales Manager, Sales Representative, and Marketing Manager. For example, an Admin can manage all users, while a Sales Representative can only view companies assigned to them.
>
> Third, we built the React, Vite, Tailwind CSS, and React Router frontend with reusable components, protected routes, User Management, Profile management, and the **Company Management module**—supporting CRUD, debounced search, industry/location/size/status filters, sorting, and server-side pagination.
>
> Because we haven't connected our cloud MongoDB Atlas cluster yet, we also added a strictly safeguarded, local-only **Demo Login** mode for today's UI preview that is disabled by default and automatically stripped from production builds. Right now, our React production build passes, and our Auth, RBAC, and Company APIs pass offline tests using mocked stores. Our immediate next step is connecting MongoDB Atlas in `backend/.env` to run live database tests and then completing Contacts, Leads, the Demo ERP website with Buying Intent Scoring, Campaigns, Analytics charts, and Socket.IO notifications."
