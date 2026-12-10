# MarketPulse – Implementation Plan

**Project Title:** MarketPulse – AI-Powered B2B Sales & Marketing Intelligence Platform  
**Tagline:** *Build. Analyze. Prioritize. Convert.*  
**Architecture Reference:** [architecture.md](./architecture.md)  
**Target Level:** College-Level Full-Stack MERN Project

---

## 1. Introduction

This document defines the step-by-step **Implementation Plan** for building **MarketPulse**, a B2B sales and marketing intelligence platform built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js). It translates the system design in `architecture.md` and the original project specification into **10 sequential, manageable development phases**.

Each phase explains:
- What will be built.
- Which dependencies must be completed first.
- Which technologies and tools will be used.
- What concrete output is expected before moving forward.

> **Scope Note:** All core phases focus strictly on the mandatory MERN functionality (9 MongoDB collections, 4 user roles, 8 core modules, 13 application pages, the demonstration ERP website, and Socket.IO notifications). The **AI features** described in Section 12 of the project documentation (AI Account Summary, AI Sales Assistant, Natural Language Search, Advanced Intent Scoring, and AI Campaign Generator) are treated strictly as **optional post-core extensions** after Phase 10 is stable.

---

## 2. Project Development Strategy

To avoid rework and keep the project realistic for a college timeline, development follows five practical rules:

1. **Database-First Planning:** Design all 9 MongoDB collections, relationships, and indexes before writing backend routes or frontend forms.
2. **Backend-Before-Integration:** Build and test each REST API endpoint independently in **Postman** before connecting it to React.
3. **Incremental Module Delivery:** Build one functional module at a time—starting with authentication and core CRM accounts, then layering tracking, intent scoring, campaigns, analytics, and real-time notifications on top.
4. **Backend-Enforced Logic & Security:** Keep password hashing, JWT/role checks, buying intent scoring, duplicate event checks, and MongoDB aggregations on the Express server rather than inside React.
5. **No Hardcoded Dashboard Data:** All tables, timelines, KPI cards, and charts must read live records from MongoDB.

### Phase Dependency Flow (Mermaid)

```mermaid
flowchart TD
    P1["Phase 1: Requirement Analysis<br/>& Database Design"]
    P2["Phase 2: Frontend Setup<br/>& UI Shell"]
    P3["Phase 3: Backend Setup<br/>& 9 Models"]
    P4["Phase 4: Authentication<br/>& RBAC (4 Roles)"]
    P5["Phase 5: Company, Contact<br/>& Lead Management"]
    P6["Phase 6: Activity Tracking<br/>& Intent Scoring"]
    P7["Phase 7: Marketing Campaign<br/>Management"]
    P8["Phase 8: Analytics<br/>Dashboard"]
    P9["Phase 9: Task Management<br/>& Notifications (Socket.IO)"]
    P10["Phase 10: Testing<br/>& Deployment"]

    P1 --> P2
    P1 --> P3
    P2 --> P4
    P3 --> P4
    P4 --> P5
    P5 --> P6
    P5 --> P7
    P6 --> P7
    P5 --> P8
    P6 --> P8
    P7 --> P8
    P5 --> P9
    P6 --> P9
    P7 --> P9
    P8 --> P10
    P9 --> P10
```

---

## 3. Development Environment and Tools

Before starting Phase 1, the following local tools and accounts should be prepared:

| Category | Tool / Service | Purpose |
| :--- | :--- | :--- |
| **Runtime & Packages** | Node.js & npm | Running the Express backend and React build tools |
| **Database** | MongoDB Community Server or MongoDB Atlas | Local development database and cloud database for deployment |
| **Code Editor** | Visual Studio Code | Writing frontend, backend, and documentation files |
| **API Testing** | Postman | Testing every REST endpoint and saving a shareable collection |
| **Version Control** | Git & GitHub | Branching, commit history, and hosting source code |
| **Browser & Debugging** | Chrome / Edge + React DevTools | Inspecting UI layouts, network requests, and WebSocket events |
| **Configuration** | `.env` and `.env.example` | Storing secrets (`MONGO_URI`, `JWT_SECRET`, `PORT`) safely outside Git |

---

## 4. Phase 1 – Requirement Analysis and Database Design

### What Will Be Developed
- Thorough review of the **Jewellery ERP software** B2B sales problem statement and user workflows across all 4 roles (`Admin`, `Sales Manager`, `Sales Representative`, `Marketing Manager`).
- Low-fidelity UI wireframes and navigation flow for all **13 MarketPulse pages** (`Login`, `Register`, `Dashboard`, `Companies`, `Company Details`, `Contacts`, `Leads`, `Campaigns`, `Campaign Details`, `Tasks`, `Notifications`, `User Management`, `Profile`) plus the **Demonstration ERP Website** (6 pages/actions).
- Complete database schema specification and **ER diagram** covering all **9 MongoDB collections**: `Users`, `Companies`, `Contacts`, `Leads`, `Activities`, `Campaigns`, `CampaignAccounts`, `Tasks`, and `Notifications`.
- Definition of required fields, `enum` values, `ObjectId` references, timestamps, and query indexes.

### Dependencies
- None (Starting phase).

### Technologies and Tools Used
- Markdown / Diagramming tools (Mermaid ER diagrams, pen-and-paper or wireframe tool).
- MongoDB data modeling concepts (references, validation, indexes).

### Expected Output
- Approved `architecture.md` and `implementationplan.md`.
- Complete ER diagram and field-level schema checklist for all 9 collections.
- Wireframe sketches for the 13 application pages and the demo website.

---

## 5. Phase 2 – Frontend Setup and UI Development

### What Will Be Developed
- React.js Single-Page Application project structure inside `frontend/`.
- Responsive layout shell (`Sidebar`, `Navbar`, page container) styled with **Tailwind CSS or Bootstrap**.
- **React Router** navigation structure with routes for all 13 pages and placeholder views.
- Reusable UI building blocks: `DataTable` (with pagination controls), `Modal`, `FormInput` (with validation error display), `LoadingSpinner`, `Toast/AlertBanner`, `IntentBadge`, and `StatusPill`.
- Initial static/placeholder UI screens for `Dashboard` and `Companies` to verify layout responsiveness before connecting live APIs.

### Dependencies
- **Phase 1** (requires wireframes and page navigation map).

### Technologies and Tools Used
- React.js, JavaScript, HTML5, CSS3, Tailwind CSS or Bootstrap, React Router, Axios or Fetch API (client configuration).

### Expected Output
- A runnable React frontend skeleton with clean navigation across all 13 planned pages, responsive layout, and reusable UI components ready for API integration.

---

## 6. Phase 3 – Backend Setup and REST API Development

### What Will Be Developed
- Structured Express.js server inside `backend/` following the exact folder layout from `architecture.md`:
  - `config/` (MongoDB connection & environment loader)
  - `models/` (all 9 Mongoose schemas with validation rules, `enum` constraints, `timestamps: true`, and indexes)
  - `controllers/`, `routes/`, `middleware/`, `services/`, `utils/`, `app.js`, `server.js`
- Base Express configuration: JSON body parsing, CORS setup, **Multer** configuration (for file uploads where applicable), `ObjectId` validation helper, and centralized error-handling middleware returning standard HTTP status codes.
- Environment configuration template (`.env.example`).

### Dependencies
- **Phase 1** (requires finalized 9-collection database schema and reference design).

### Technologies and Tools Used
- Node.js, Express.js, Mongoose, MongoDB (local or Atlas), Multer, `dotenv`, `cors`, Postman.

### Expected Output
- Express server connecting cleanly to MongoDB.
- All 9 Mongoose models defined and registered.
- Health-check endpoint verified in Postman with centralized error handling active.

---

## 7. Phase 4 – Authentication and Role-Based Authorization

### What Will Be Developed
- **Backend (Module 1):**
  - User registration (`POST /api/auth/register`) and login (`POST /api/auth/login`) with **bcrypt** password hashing and **JWT** token signing.
  - Profile retrieval/update and password change endpoints.
  - `authMiddleware` to verify JWT tokens on private routes and exclude password fields from responses.
  - `roleMiddleware` enforcing the **4 user roles** (`Admin`, `Sales Manager`, `Sales Representative`, `Marketing Manager`).
  - User management endpoints (`GET /api/users` and Admin create/update/delete/assign-role endpoints).
- **Frontend:**
  - Auth Context/state storing token and current user role.
  - `ProtectedRoute` and `RoleGuard` components plus role-based Sidebar link visibility.
  - Functional `Login`, `Register`, `Profile`, and `User Management` (Admin) pages connected to the backend.

### Dependencies
- **Phase 2** (React routing and form components).
- **Phase 3** (`Users` Mongoose model and Express middleware pipeline).

### Technologies and Tools Used
- `bcrypt`, `jsonwebtoken` (JWT), Express middleware, React Context, React Router, Axios interceptors, Postman.

### Expected Output
- Working end-to-end authentication and role-based access control: unauthenticated or unauthorized requests return `401`/`403` from the backend, and each of the 4 roles sees only permitted pages and data.

---

## 8. Phase 5 – Company, Contact and Lead Management

### What Will Be Developed
- **Backend (Module 2 & Module 3):**
  - `Companies` CRUD APIs (`GET`, `POST`, `GET /:id`, `PUT /:id`, `DELETE /:id`) supporting backend search by name, filtering by industry, location, company size (`Small`, `Medium`, `Large`), and status (`Prospect`, `Customer`, `Inactive`), sorting by `intentScore` or `annualRevenue`, and server-side pagination.
  - `Contacts` CRUD APIs (`GET /api/contacts`, `POST /api/contacts`, update/delete) linked to `Companies` via `companyId`.
  - `Leads` CRUD APIs (`GET /api/leads`, `POST /api/leads`, `PUT /api/leads/:id`) linking `Companies`, `Contacts`, and assigned `Users` (Sales Reps), supporting all **7 lead stages** (`New`, `Contacted`, `Qualified`, `Proposal`, `Negotiation`, `Converted`, `Lost`), notes, and follow-up dates.
  - Role scoping (e.g., Sales Representatives view assigned accounts/leads; Sales Managers view and assign across teams).
- **Frontend:**
  - `Companies` page with debounced search, multi-filter controls, sorting, and server-side paginated table.
  - `Company Details` page displaying company profile and associated contacts.
  - `Contacts` page and `Leads` page (stage updates, rep assignment, notes, and follow-up scheduling).

### Dependencies
- **Phase 4** (requires authenticated users, roles, and protected APIs).

### Technologies and Tools Used
- Express controllers/routes, Mongoose queries (`populate`, pagination, regex/text filtering), React forms with validation, debounced search inputs, Postman.

### Expected Output
- Complete B2B CRM core: Admins/Sales Managers can manage companies and assign leads, and Sales Representatives can manage contacts and move assigned leads through all 7 stages.

---

## 9. Phase 6 – Website Activity Tracking and Intent Scoring

### What Will Be Developed
- **Demonstration ERP Website (`demo-website/`):**
  - A simple public website for a fictional Jewellery ERP software vendor featuring **6 elements**: Homepage, Product Page, Pricing Page, About Page, Contact Page (Enquiry Form), and Brochure Download option.
  - A simulated company selector or demonstration form so visitors can be associated with a target company in MarketPulse without needing commercial IP-enrichment.
  - Client-side event emitter calling `POST /api/activities` whenever a visitor views tracked pages, downloads a brochure, submits an enquiry, or performs a repeat visit.
- **Backend (Module 4 & Module 5):**
  - `Activities` API (`POST /api/activities`, `GET /api/activities`) storing `companyId`/`visitorId`, `eventType`, `visitedPage`, `sessionId`, `metadata`, and `timestamp`.
  - **Buying Intent Scoring Service:**
    - Duplicate event prevention within a session/cooldown window.
    - Rule-based points: Homepage (`+5`), Product Page (`+10`), Pricing Page (`+20`), Brochure Download (`+15`), Contact Form Submission (`+30`), Repeated Visit (`+10`).
    - Score normalization capped at **100**, updating `intentScore` and classification (`0–39` Low, `40–69` Medium, `70–100` High) on the `Companies` document.
    - Optional automatic `Lead` creation (`New` stage) when a Contact Form enquiry is submitted.
- **Frontend:**
  - Activity Timeline and Buying Intent Score Breakdown integrated into the `Company Details` page, plus Intent Score badges/sorting in the `Companies` table.

### Dependencies
- **Phase 5** (requires `Companies` and `Leads` collections and `Company Details` page).

### Technologies and Tools Used
- HTML5/CSS3/JavaScript (or lightweight React) for the demo site, Fetch/Axios tracking calls, Express service layer (`services/intentService.js`), Mongoose (`Activities` + `Companies`), Postman.

### Expected Output
- Actions performed on the demonstration ERP website immediately create records in `Activities`, update the corresponding company's `intentScore` and intent level on the backend, prevent duplicate scoring, and appear in the company's timeline in MarketPulse.

---

## 10. Phase 7 – Marketing Campaign Management

### What Will Be Developed
- **Backend (Module 6):**
  - `Campaigns` CRUD APIs (`GET /api/campaigns`, `POST /api/campaigns`, update/archive/detail endpoints) restricted appropriately to `Marketing Manager` and `Admin` (with read access for oversight).
  - Audience targeting logic: filter `Companies` matching campaign criteria (`targetIndustry`, `targetLocation`, `minIntentScore`, `targetCompanySizes`) and create links in the `CampaignAccounts` collection.
  - Campaign performance calculation aggregating total targeted companies, total targeted contacts, enquiries, converted leads, and campaign conversion rate.
- **Frontend:**
  - `Campaigns` listing and creation/edit workflows (`Draft`, `Active`, `Completed` statuses) with dynamic target-audience preview.
  - `Campaign Details` page showing targeted companies (`CampaignAccounts`) and campaign performance metrics.

### Dependencies
- **Phase 5** (`Companies`, `Contacts`, `Leads`).
- **Phase 6** (requires `intentScore` on companies for intent-threshold targeting such as `Intent Score >= 60`).

### Technologies and Tools Used
- Express controllers/services, Mongoose queries & compound indexes on `CampaignAccounts`, React forms & data tables, Postman.

### Expected Output
- Marketing Managers can create campaigns targeting high-intent prospects (e.g., Jewellery companies in India with `intentScore >= 60`), save matching accounts in `CampaignAccounts`, and view campaign conversion analytics.

---

## 11. Phase 8 – Analytics Dashboard

### What Will Be Developed
- **Backend (Module 7):**
  - `GET /api/analytics/dashboard` using **MongoDB Aggregation Pipelines** (`$match`, `$group`, `$count`, `$sort`, `$lookup`) scoped by the logged-in user's role.
  - Computes all **8 required KPI metrics**: `Total Companies`, `Total Contacts`, `Total Leads`, `High Intent Accounts`, `Active Campaigns`, `Converted Leads`, `Conversion Rate`, and `Revenue Pipeline`.
  - Computes datasets for all **6 required charts**:
    1. Leads by status
    2. Companies by industry
    3. Monthly lead generation
    4. Campaign performance
    5. High-intent companies
    6. Sales representative performance
- **Frontend:**
  - Complete `Dashboard` page displaying live KPI summary cards and interactive charts using **Recharts or Chart.js**, with loading states and error handling.

### Dependencies
- **Phase 5**, **Phase 6**, and **Phase 7** (requires real records in `Companies`, `Contacts`, `Leads`, `Activities`, `Campaigns`, and `CampaignAccounts`).

### Technologies and Tools Used
- MongoDB Aggregation Framework via Mongoose, Express analytics controller/service, **Recharts or Chart.js**, React loading/error UI states.

### Expected Output
- A role-aware, database-driven analytics dashboard whose KPIs and 6 charts update dynamically whenever underlying companies, leads, activities, or campaigns change.

---

## 12. Phase 9 – Task Management and Notifications

### What Will Be Developed
- **Backend (Module 8):**
  - `Tasks` CRUD APIs (`GET /api/tasks`, `POST /api/tasks`, update status/completion) supporting due dates, assignment to users, association with companies/leads, and all **4 task statuses** (`Pending`, `In Progress`, `Completed`, `Overdue`).
  - `Notifications` API (`GET /api/notifications`, mark as read) persisting notification history in MongoDB.
  - **Socket.IO server integration** in `server.js` using user-specific rooms (`userId`).
  - Notification triggers wired into backend services/controllers for all **5 required events**:
    1. High-intent company identified (`intentScore >= 70`)
    2. New lead assigned to a Sales Representative
    3. Follow-up task approaching its due date
    4. Lead status changed
    5. Campaign reaches its target
- **Frontend:**
  - `Tasks` page (create, filter pending/overdue, update status, mark complete).
  - `Notifications` page and live Navbar notification badge connected via **Socket.IO Client**.

### Dependencies
- **Phase 4** (user identity & socket room mapping).
- **Phases 5, 6, and 7** (provides the lead, intent, and campaign events that trigger notifications).

### Technologies and Tools Used
- **Socket.IO** (server and client), Express, Mongoose (`Tasks` and `Notifications` models), React Notification Context/Toaster, Postman.

### Expected Output
- Sales Representatives and Managers can manage follow-up tasks, view past notifications stored in MongoDB, and receive instant Socket.IO alerts in the browser when key sales/intent events occur.

---

## 13. Phase 10 – Testing and Deployment

### What Will Be Developed
- **API & Functional Testing:**
  - End-to-end **Postman** collection testing all 12 scenarios required in Section 14 of the project documentation:
    1. Valid & invalid user registration
    2. Correct & incorrect login credentials
    3. Unauthorized API access (`401`)
    4. Role-based permission enforcement across all 4 roles (`403`)
    5. Company creation, update, search, filter, sort, pagination, and deletion
    6. Contact & lead creation, assignment, and stage progression
    7. Activity recording from the demonstration website
    8. Intent score calculation, capping at 100, and duplicate prevention
    9. Campaign creation and audience filtering
    10. Dashboard analytics accuracy against database records
    11. Task creation, due-date status handling, and completion
    12. Real-time + persistent notification generation
  - Frontend verification of loading indicators, form validation errors, and graceful handling of failed API responses.
- **Deployment & Final Presentation Preparation:**
  - Configure production MongoDB Atlas cluster and environment variables (`.env.example` verified).
  - Deploy backend (with Socket.IO support), React frontend, and demonstration website, verifying CORS and live API connectivity.
  - Prepare `README.md`, API documentation, project screenshots, presentation slides, and a full end-to-end **demo video** (following the Jewellery ERP workflow).
- **Optional Post-Core Extensions (Only If Core Is 100% Complete):**
  - Optionally explore one or more Section 12 AI extensions (AI-Powered Account Summary, AI Sales Assistant, Natural Language Search, Advanced Intent Scoring, or AI Campaign Generator) without breaking core functionality.

### Dependencies
- **Phases 1 through 9** (all core modules must be feature-complete).

### Technologies and Tools Used
- Postman (Collection Runner), Browser DevTools, MongoDB Atlas, cloud hosting platforms suitable for MERN apps (e.g., Render/Railway for Node+Express, Vercel/Netlify for React), Git & GitHub.

### Expected Output
- Verified, bug-free, deployed MarketPulse application + Demonstration Website, complete Postman collection, clean GitHub repository, project presentation, and recorded demo walkthrough.

---

## 14. Git and GitHub Workflow

To maintain clean version control throughout the semester without losing code or leaking secrets:

1. **Repository Structure:**
   - `frontend/` (MarketPulse React SPA)
   - `backend/` (Express REST API + Socket.IO + Mongoose models)
   - `demo-website/` (Demonstration ERP website)
   - `architecture.md`, `implementationplan.md`, `README.md`, `.env.example`, `.gitignore`, and `postman/` (exported API collection)
2. **Branching Strategy (Simple & Academic-Friendly):**
   - `main`: Stable, reviewed milestone builds only.
   - `dev` (or feature branches such as `feat/auth-rbac`, `feat/companies-leads`, `feat/intent-scoring`, `feat/campaigns`, `feat/analytics-notifications`): Active phase work merged into `main` after testing.
3. **Commit Discipline:**
   - Make small, meaningful commits per completed task (e.g., `feat: add Company and Contact Mongoose schemas`, `feat: implement JWT auth middleware`).
4. **Secret Protection:**
   - Ensure `.gitignore` excludes `node_modules/`, `.env`, build artifacts, and logs before the very first commit. Never push MongoDB credentials, JWT secrets, or API keys to GitHub.

---

## 15. Expected Final Deliverables

At the end of Phase 10, the final submission will include all **9 required deliverables** from the project documentation:

| # | Deliverable | Description |
| :-: | :--- | :--- |
| 1 | **GitHub Repository** | Complete MERN source code (`frontend/`, `backend/`, `demo-website/`), `README.md`, installation steps, and screenshots |
| 2 | **Project Documentation** | `architecture.md` and `implementationplan.md` covering system design and phased execution |
| 3 | **Database Design** | ER diagram and schema documentation for all 9 MongoDB collections and their relationships |
| 4 | **API Documentation** | Request/response formats, HTTP status codes, and role permissions for all REST endpoints |
| 5 | **Postman Collection** | Exported JSON collection covering auth, RBAC, CRUD, tracking, campaigns, tasks, notifications, and analytics |
| 6 | **Environment Configuration** | Sample `.env.example` showing required environment variables without real secrets |
| 7 | **Deployed Application** | Live working URLs for the MarketPulse web app and Demonstration ERP website |
| 8 | **Project Presentation** | Structured slide deck explaining the problem statement, architecture, database, intent engine, and results |
| 9 | **Demo Video** | Complete end-to-end walkthrough demonstrating user setup, demo website tracking, intent scoring, campaigns, tasks, notifications, and dashboard analytics |
