# MarketPulse – System Architecture

**Project Title:** MarketPulse – AI-Powered B2B Sales & Marketing Intelligence Platform  
**Tagline:** *Build. Analyze. Prioritize. Convert.*  
**Architecture Type:** Proposed System Architecture (College-Level Full-Stack MERN Application)  
**Inspiration:** Demandbase (Account-Based Marketing & Go-to-Market Platform)

---

## 1. Project Overview

**MarketPulse** is a Business-to-Business (B2B) sales and marketing intelligence web platform built using the **MERN stack** (MongoDB, Express.js, React.js, Node.js). It provides a centralized system where B2B organizations can store potential customer company records, manage contacts and sales leads, track visitor activity from a demonstration business website, calculate buying intent scores, run targeted marketing campaigns, manage follow-up tasks, receive real-time notifications, and monitor performance through analytics dashboards.

Inspired by **Demandbase** (an enterprise Account-Based Marketing and Go-to-Market platform), MarketPulse is designed as an **educational, college-level implementation** of core B2B intelligence concepts rather than a commercial replica. Instead of scattering spreadsheets, emails, and manual follow-ups across teams, MarketPulse brings sales and marketing workflows together in one unified web application.

> **Note on AI Features:** While the project title references AI-powered intelligence, all LLM/AI capabilities (such as AI account summaries, an AI sales assistant, natural language search, advanced ML-style scoring, and AI campaign copy generation) are designed strictly as **optional future extensions**. The core platform operates deterministically using MERN, rule-based intent scoring, and MongoDB aggregation pipelines.

---

## 2. Problem Statement

Consider a software company that sells **ERP software to jewellery businesses** (jewellery manufacturers, wholesalers, and retailers). In a traditional sales workflow, the company faces six core challenges:

1. **No Centralized Account Database:** Details of potential customer companies are scattered or missing, making team-wide visibility difficult.
2. **No Visibility into Buyer Interest:** The company cannot easily see which prospective businesses are visiting its website, reading pricing pages, or downloading brochures.
3. **Inability to Prioritize Leads:** Without measurable interest signals, sales representatives treat cold prospects and warm prospects the same way.
4. **Disconnected Sales Workflows:** Sales representatives struggle to track lead stages, notes, and follow-up tasks consistently.
5. **Inefficient Campaign Targeting:** Marketing managers cannot easily filter target companies by industry, location, company size, and buying intent before launching campaigns.
6. **Lack of Managerial Oversight:** Managers have no centralized dashboard showing lead conversion rates, pipeline value, campaign performance, or representative productivity.

**MarketPulse solves these problems** by combining centralized account/contact/lead management with automated website activity tracking, backend buying intent scoring, targeted campaign filtering, task reminders, real-time notifications, and database-driven analytics.

---

## 3. Technology Stack (MERN)

MarketPulse follows a monolithic **3-tier client–server architecture** powered by the MERN stack, supplemented only by essential libraries explicitly specified in the project requirements:

| Layer | Technology | Purpose in MarketPulse |
| :--- | :--- | :--- |
| **Frontend (Client)** | **React.js** (JavaScript, HTML5, CSS3) | Single-Page Application (SPA) user interface with reusable components |
| | **Tailwind CSS or Bootstrap** | Responsive layout, utility/component styling, and consistent UI design |
| | **React Router** | Client-side routing and protected route guards |
| | **Axios or Fetch API** | HTTP communication with the Express REST API |
| | **Recharts or Chart.js** | Interactive charts on the analytics dashboard |
| | **Socket.IO Client** | Receiving real-time notification events from the server |
| **Backend (Server)** | **Node.js** | JavaScript runtime environment for the server |
| | **Express.js** | Web framework for REST API routing, middleware, and error handling |
| | **Mongoose** | ODM (Object Data Modeling) for MongoDB schemas, validation, and queries |
| | **JWT (`jsonwebtoken`)** | Stateless token-based authentication and role verification |
| | **bcrypt** | Secure one-way password hashing with salt |
| | **Socket.IO** | Real-time bidirectional notifications for important sales/intent events |
| | **Multer** | Multipart file upload handling (where applicable, e.g., brochures/documents) |
| **Database** | **MongoDB** (Local or MongoDB Atlas) | NoSQL document database storing all 9 application collections |
| **Demo Client** | **HTML/CSS/JS or React** | Lightweight demonstration ERP business website that emits tracking events |
| **Dev & Testing** | **Git & GitHub, Postman** | Version control and REST API testing |

> **Why this stack fits a college project:** Everything uses JavaScript/JSON end-to-end (frontend, backend, and database documents), avoids complex infrastructure like microservices, Docker, Kubernetes, or Redis, and runs cleanly on a single Node.js backend connected to MongoDB.

---

## 4. High-Level System Architecture

MarketPulse uses a **three-tier architecture** plus an external **Demonstration Business Website** that acts as an activity source:

1. **Presentation Tier (React.js SPA + Demonstration Website):**
   - **MarketPulse Web App:** Used internally by Admins, Sales Managers, Sales Representatives, and Marketing Managers. Communicates with the backend via REST APIs (HTTP/JSON) and receives instant alerts over a Socket.IO WebSocket connection.
   - **Demonstration ERP Website:** A simple public-facing website for a fictional Jewellery ERP software vendor (with Homepage, Product, Pricing, About, Contact pages, and Brochure Download). It sends visitor activity events (e.g., page views, downloads, enquiry form submissions) to the MarketPulse backend API.
2. **Application Tier (Node.js + Express.js):**
   - Exposes RESTful endpoints under `/api/*`.
   - Enforces authentication (JWT) and role-based access control (RBAC) through middleware.
   - Executes all core business logic on the server: CRUD operations, buying intent score calculation, duplicate event prevention, campaign audience matching, MongoDB aggregation queries, and Socket.IO notification dispatching.
3. **Data Tier (MongoDB + Mongoose):**
   - Persists all 9 collections (`Users`, `Companies`, `Contacts`, `Leads`, `Activities`, `Campaigns`, `CampaignAccounts`, `Tasks`, `Notifications`).
   - Enforces schema rules, timestamps, references (`ObjectId`), and indexes for fast search, filter, sort, pagination, and analytics.

### How the Layers Communicate
- **React → Express:** React triggers Axios/Fetch HTTP requests with a `Bearer <JWT>` header. Express validates the token and role, calls the controller/service, queries MongoDB via Mongoose, and returns JSON responses.
- **Demo Website → Express:** When a simulated company visitor views a page, downloads a brochure, or submits an enquiry on the demo site, it sends a `POST /api/activities` request to Express.
- **Express → React (Real-Time):** When key events occur (such as a company crossing the High Intent threshold or a lead being assigned), Express saves a record in `Notifications` and emits a Socket.IO event to the target user's connected client.

---

## 5. Architecture Diagram (Mermaid)

```mermaid
flowchart LR
    subgraph Clients["Presentation Tier"]
        UI["MarketPulse React SPA<br/>(Dashboard, CRM, Campaigns, Tasks)"]
        DEMO["Demonstration ERP Website<br/>(Home, Product, Pricing, Contact, Brochure)"]
    end

    subgraph Server["Application Tier (Node.js + Express.js)"]
        AUTH["Auth & RBAC Middleware<br/>(JWT + Role Check)"]
        CTRL["REST API Controllers<br/>(/api/auth, companies, leads, etc.)"]
        INTENT["Intent Scoring Service<br/>(Rule Engine + Deduplication)"]
        ANALYTICS["Analytics Service<br/>(MongoDB Aggregations)"]
        SOCK["Socket.IO Server<br/>(Real-Time Notifications)"]
    end

    subgraph DB["Data Tier"]
        MONGO[("MongoDB Database<br/>(9 Collections via Mongoose)")]
    end

    UI -- "HTTPS / REST JSON + JWT" --> AUTH
    UI <-- "WebSocket (Socket.IO)" --> SOCK
    DEMO -- "POST /api/activities" --> CTRL
    AUTH --> CTRL
    CTRL --> INTENT
    CTRL --> ANALYTICS
    CTRL --> SOCK
    CTRL <--> MONGO
    INTENT <--> MONGO
    ANALYTICS <--> MONGO
    SOCK --> MONGO
```

---

## 6. Frontend Architecture

The frontend is a **React.js Single-Page Application (SPA)** designed around reusable components, role-aware navigation, responsive layouts, and clean separation between UI rendering and API communication.

### Key Structural Layers
1. **Pages (13 Core Application Pages):**
   - **Public Pages:** `Login`, `Register`
   - **Core Workspace Pages:** `Dashboard`, `Companies`, `Company Details` (with activity timeline & intent breakdown), `Contacts`, `Leads`, `Campaigns`, `Campaign Details` (with performance metrics), `Tasks`, `Notifications`, `User Management` (Admin only), `Profile`
2. **Reusable Components:**
   - Layout components (`Sidebar`, `Navbar`, `ProtectedRoute`, `RoleGuard`)
   - Data display components (`DataTable` with server-side pagination, `IntentBadge`, `StatusPill`, `ActivityTimeline`, `ChartCard`)
   - Form & feedback components (`Modal`, `FormInput` with validation errors, `LoadingSpinner`, `Toast/AlertBanner`)
3. **Routing & Access Control:**
   - **React Router** maps URLs to page components.
   - `ProtectedRoute` checks if a valid user session/token exists; unauthenticated visitors are redirected to `/login`.
   - Role-aware navigation hides links a user is not permitted to use (e.g., only `Admin` sees `User Management`), while relying on the backend as the true security boundary.
4. **State & API Service Layer:**
   - Auth Context (or global state) holds the authenticated user profile, role, and JWT token.
   - Centralized Axios/Fetch service modules (e.g., `authService`, `companyService`, `leadService`, `analyticsService`) attach the JWT token to outgoing requests and standardize error handling.
   - Search inputs use **debouncing** (e.g., 300–500 ms delay) to avoid sending unnecessary API requests on every keystroke.
   - Tables pass `page`, `limit`, `search`, `sort`, and filter parameters to backend APIs for **server-side pagination**.
5. **Visualization & Real-Time Updates:**
   - **Recharts or Chart.js** renders the 6 required analytics charts using live data from `/api/analytics/dashboard`.
   - A **Socket.IO client** connects after login and listens for incoming notifications, updating the notification bell counter and list in real time.

---

## 7. Backend Architecture

The backend is a **modular Express.js REST API server** built on Node.js. It separates HTTP routing from request handling, reusable business logic, and data models so the codebase stays easy to understand, test in Postman, and explain in an academic review.

### Folder Structure
```text
backend/
├── config/         # Database connection (MongoDB/Mongoose) and environment configuration
├── models/         # 9 Mongoose schemas and model definitions
├── controllers/    # Request parsing, calling services/models, sending HTTP responses
├── routes/         # Express route definitions mapped to controllers and middleware
├── middleware/     # JWT verification, role authorization, Multer upload, error handler
├── services/       # Business logic (e.g., intent scoring engine, notification creator)
├── utils/          # Helper functions (token generation, score constants, validators)
├── app.js          # Express app setup (CORS, JSON parser, routes, error middleware)
└── server.js       # Entry point: connects to MongoDB, starts HTTP + Socket.IO server
```

### How Request Processing Works
1. **Middleware Pipeline:** Incoming requests pass through `express.json()`, CORS configuration, and (for private routes) `authMiddleware` (JWT verification) and `roleMiddleware` (RBAC check).
2. **Routing (`routes/`):** Maps HTTP method + URL path (e.g., `PUT /api/leads/:id`) to the appropriate controller.
3. **Controllers (`controllers/`):** Validate inputs and `ObjectId` parameters, invoke services or Mongoose queries, and return proper HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `500`).
4. **Services (`services/`):** Encapsulate multi-step domain logic—most importantly the **Buying Intent Scoring Engine**, duplicate event checks, campaign audience matching, and notification generation—keeping controllers clean.
5. **Centralized Error Handling:** Any thrown or forwarded error reaches a single Express error-handling middleware in `app.js`, which formats consistent JSON error messages without leaking stack traces or secrets.

---

## 8. Database Architecture

MarketPulse uses **MongoDB** with **Mongoose** as the Object Data Modeling (ODM) layer.

### Core Design Principles
- **Document References over Excessive Nesting:** Related entities (such as `Contacts` belonging to `Companies`, or `Leads` linking `Companies`, `Contacts`, and assigned `Users`) use `mongoose.Schema.Types.ObjectId` references (`ref`) so data is not duplicated across documents and updates stay consistent.
- **Schema Validation:** Required fields, `enum` constraints (for roles, company sizes, account statuses, lead stages, campaign statuses, and task statuses), and data types (`String`, `Number`, `Date`, `ObjectId`) are enforced at the Mongoose schema level.
- **Automatic Timestamps:** All schemas enable `{ timestamps: true }` to track `createdAt` and `updatedAt` consistently.
- **Indexing for Performance:** Indexes are added on frequently queried and sorted fields:
  - `Users`: `email` (unique)
  - `Companies`: `name`, `industry`, `location`, `companySize`, `status`, `intentScore`
  - `Contacts`: `companyId`, `email`
  - `Leads`: `companyId`, `assignedTo`, `status`
  - `Activities`: `companyId`, `sessionId`, `eventType`, `createdAt`
  - `CampaignAccounts`: `campaignId`, `companyId` (compound index to avoid duplicate company-campaign links)
  - `Tasks`: `assignedTo`, `dueDate`, `status`
  - `Notifications`: `userId`, `isRead`, `createdAt`

---

## 9. Database Collections and Relationships

The database consists of **9 MongoDB collections** defined in the project specification:

| # | Collection | Responsibility | Key Fields |
| :-: | :--- | :--- | :--- |
| 1 | **Users** | Application users, credentials, and RBAC roles | `name`, `email` (unique), `password` (bcrypt hash), `role` (`Admin`, `Sales Manager`, `Sales Representative`, `Marketing Manager`), `createdAt` |
| 2 | **Companies** | Centralized B2B target accounts & buying intent score | `name`, `website`, `industry`, `location`, `employeeCount`, `annualRevenue`, `companySize` (`Small`, `Medium`, `Large`), `status` (`Prospect`, `Customer`, `Inactive`), `intentScore` (0–100), `intentLevel` (`Low`, `Medium`, `High`), `assignedTo` (User ref), `createdAt` |
| 3 | **Contacts** | Decision-makers and stakeholders inside companies | `firstName`, `lastName`, `email`, `phone`, `designation`, `companyId` (Company ref), `createdAt` |
| 4 | **Leads** | Sales opportunities moving through pipeline stages | `title`, `companyId` (Company ref), `contactId` (Contact ref), `assignedTo` (User ref), `status` (`New`, `Contacted`, `Qualified`, `Proposal`, `Negotiation`, `Converted`, `Lost`), `estimatedValue`, `notes`, `followUpDate`, `createdAt` |
| 5 | **Activities** | Tracked visitor events from the demonstration website | `companyId` (Company ref, or `visitorId`), `eventType`, `visitedPage`, `sessionId`, `scoreAwarded`, `metadata`, `timestamp` / `createdAt` |
| 6 | **Campaigns** | Marketing campaigns and target audience criteria | `name`, `description`, `targetIndustry`, `targetLocation`, `minIntentScore`, `targetCompanySizes`, `startDate`, `endDate`, `status` (`Draft`, `Active`, `Completed`), `createdBy` (User ref), `createdAt` |
| 7 | **CampaignAccounts** | Junction collection linking campaigns to targeted companies | `campaignId` (Campaign ref), `companyId` (Company ref), `enquiriesCount`, `convertedLeadsCount`, `status`, `createdAt` |
| 8 | **Tasks** | Follow-up actions assigned to team members | `title`, `description`, `assignedTo` (User ref), `companyId` (Company ref, optional), `leadId` (Lead ref, optional), `dueDate`, `status` (`Pending`, `In Progress`, `Completed`, `Overdue`), `createdAt` |
| 9 | **Notifications** | Persistent alert history for real-time & past notifications | `userId` (User ref), `type`, `message`, `relatedEntityId`, `isRead`, `createdAt` |

### Entity-Relationship Diagram (Mermaid)

```mermaid
erDiagram
    USERS ||--o{ COMPANIES : "assignedTo (optional)"
    USERS ||--o{ LEADS : "assignedTo"
    USERS ||--o{ CAMPAIGNS : "createdBy"
    USERS ||--o{ TASKS : "assignedTo"
    USERS ||--o{ NOTIFICATIONS : "receives"

    COMPANIES ||--o{ CONTACTS : "has"
    COMPANIES ||--o{ LEADS : "generates"
    COMPANIES ||--o{ ACTIVITIES : "performs"
    COMPANIES ||--o{ CAMPAIGN_ACCOUNTS : "targeted in"
    COMPANIES ||--o{ TASKS : "linked to"

    CONTACTS ||--o{ LEADS : "primary contact"
    LEADS ||--o{ TASKS : "follow-up for"

    CAMPAIGNS ||--o{ CAMPAIGN_ACCOUNTS : "targets"
```

### Summary of Relationships
- **One-to-Many:** One `Company` has many `Contacts`, `Leads`, `Activities`, and `Tasks`. One `User` can be assigned many `Leads`, `Tasks`, and `Notifications`, and a `Marketing Manager` creates many `Campaigns`.
- **Many-to-Many (via `CampaignAccounts`):** A `Campaign` can target multiple `Companies`, and a `Company` can belong to multiple `Campaigns`. `CampaignAccounts` stores this mapping cleanly along with campaign-specific engagement metrics.

---

## 10. User Roles and Permissions

MarketPulse supports **4 distinct user roles**, enforced on both the frontend UI and backend API middleware:

| Feature / Module | Admin | Sales Manager | Sales Representative | Marketing Manager |
| :--- | :---: | :---: | :---: | :---: |
| **User Management** (Create/Edit/Delete/Assign Roles) | Full Access | View Reps (Team) | No | No |
| **System Settings** | Full Access | No | No | No |
| **Companies** | View & Manage All | View All / Assign to Reps | View Assigned Companies & Activities | View / Select for Campaigns |
| **Contacts** | Full Access | View & Manage | Manage for Assigned Accounts | View Targeted Contacts |
| **Leads** | View All | View Team Leads & Assign | Manage Assigned Leads & Status/Notes | View Campaign-Driven Leads |
| **Website Activities** | View All | View All | View Assigned Company Activities | View Campaign Engagement |
| **Marketing Campaigns** | View All | View Performance | View (Read-Only if needed) | Full Access (Create, Edit, Archive, Target) |
| **Tasks** | View All | Assign & Monitor Team Tasks | Create/Update Own & Assigned Tasks | Own Tasks |
| **Analytics Dashboard** | App-Wide Analytics | Sales & Rep Performance Analytics | Personal / Assigned Lead Metrics | Marketing & Campaign Analytics |
| **Notifications & Profile** | Own Notifications & Profile | Own Notifications & Profile | Own Notifications & Profile | Own Notifications & Profile |

---

## 11. Application Modules and Their Interactions

MarketPulse is organized into **8 core functional modules** that exchange data through MongoDB and backend services:

1. **Module 1 – Authentication and User Management:**
   - Handles registration, login, logout, profile updates, password changes, JWT issuance, and role-based access control.
   - Provides user identity (`req.user.id`, `req.user.role`) to every other module.
2. **Module 2 – Company and Account Management:**
   - Maintains the centralized database of prospective B2B accounts with search, multi-filter (industry, location, size, status), sorting (intent score, revenue), and pagination.
   - Acts as the central anchor for Contacts, Leads, Activities, and Campaigns.
3. **Module 3 – Contact and Lead Management:**
   - Stores company stakeholders (`Contacts`) and sales opportunities (`Leads`) across 7 stages: `New` → `Contacted` → `Qualified` → `Proposal` → `Negotiation` → `Converted` / `Lost`.
   - Links directly to `Companies` and `Users` (Sales Reps), feeding conversion and pipeline metrics to Module 7 and triggering assignment/status notifications in Module 8.
4. **Module 4 – Website Activity and Visitor Tracking:**
   - Captures 6 visitor actions from the demonstration ERP website (`Homepage Visit`, `Product Page Visit`, `Pricing Page Visit`, `Brochure Download`, `Contact Form Submission`, `Repeated Visit`).
   - Uses simulated company identities or a demonstration form to associate visitors with a `Company` (no commercial IP-enrichment required). Optionally creates a new `Lead` when a contact form enquiry is submitted.
5. **Module 5 – Buying Intent Scoring Engine:**
   - Automatically runs in the backend whenever Module 4 records a new activity.
   - Prevents duplicate event scoring, updates the company's `intentScore` (capped at 100) and classification (`Low`, `Medium`, `High`), and triggers a notification in Module 8 if the company reaches High Intent.
6. **Module 6 – Marketing Campaign Management:**
   - Enables Marketing Managers to define target criteria (industry, location, minimum intent score, company size), query matching companies from Module 2 & Module 5, link them via `CampaignAccounts`, and track campaign status (`Draft`, `Active`, `Completed`) and conversion metrics.
7. **Module 7 – Analytics Dashboard:**
   - Aggregates live records from Modules 2, 3, 5, and 6 using MongoDB aggregation pipelines to return 8 KPI metrics (`Total Companies`, `Total Contacts`, `Total Leads`, `High Intent Accounts`, `Active Campaigns`, `Converted Leads`, `Conversion Rate`, `Revenue Pipeline`) and 6 charts (`Leads by status`, `Companies by industry`, `Monthly lead generation`, `Campaign performance`, `High-intent companies`, `Sales representative performance`).
8. **Module 8 – Task Management and Notifications:**
   - Tracks follow-up tasks (`Pending`, `In Progress`, `Completed`, `Overdue`) linked to companies or leads.
   - Generates real-time Socket.IO alerts and persistent `Notifications` records whenever a high-intent account is detected, a lead is assigned, a task nears its due date, a lead changes status, or a campaign reaches its target.

---

## 12. API Architecture

The backend exposes a **RESTful JSON API** following standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) and status codes (`200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `500 Internal Server Error`).

### Core Reference Endpoints (from Project Documentation)

| Module | Method | Endpoint | Purpose | Access |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Register a new user account | Public / Admin |
| **Auth** | `POST` | `/api/auth/login` | Authenticate user and return JWT | Public |
| **Users** | `GET` | `/api/users` | List users (for Admin & rep assignment) | Admin, Sales Manager |
| **Companies** | `GET` | `/api/companies` | List companies (search, filter, sort, paginate) | Authenticated (Role-scoped) |
| **Companies** | `POST` | `/api/companies` | Create a new company account | Admin, Sales Manager |
| **Companies** | `GET` | `/api/companies/:id` | Get company details, contacts, & activity timeline | Authenticated (Role-scoped) |
| **Companies** | `PUT` | `/api/companies/:id` | Update company details | Admin, Sales Manager |
| **Companies** | `DELETE` | `/api/companies/:id` | Delete or archive a company | Admin |
| **Contacts** | `GET` | `/api/contacts` | List/search contacts (optionally by company) | Authenticated (Role-scoped) |
| **Contacts** | `POST` | `/api/contacts` | Create a contact linked to a company | Admin, Sales Manager, Sales Rep |
| **Leads** | `GET` | `/api/leads` | List leads (filtered by role/assignment/status) | Authenticated (Role-scoped) |
| **Leads** | `POST` | `/api/leads` | Create a new sales lead | Admin, Sales Manager, Sales Rep |
| **Leads** | `PUT` | `/api/leads/:id` | Update lead status, notes, or assignment | Admin, Sales Manager, Assigned Rep |
| **Activities** | `GET` | `/api/activities` | Fetch recorded website activities | Authenticated (Role-scoped) |
| **Activities** | `POST` | `/api/activities` | Record visitor event & trigger intent scoring | Demo Website / Public Tracker |
| **Campaigns** | `GET` | `/api/campaigns` | List marketing campaigns | Admin, Marketing/Sales Manager |
| **Campaigns** | `POST` | `/api/campaigns` | Create campaign & match target companies | Admin, Marketing Manager |
| **Tasks** | `GET` | `/api/tasks` | List follow-up tasks (pending, overdue, etc.) | Authenticated (Role-scoped) |
| **Tasks** | `POST` | `/api/tasks` | Create & assign a follow-up task | Admin, Sales Manager, Sales Rep |
| **Notifications** | `GET` | `/api/notifications` | Get user's persistent notifications | Authenticated (Own records) |
| **Analytics** | `GET` | `/api/analytics/dashboard` | Fetch KPI metrics & chart datasets | Authenticated (Role-scoped) |

> **Supporting Endpoints:** Additional standard endpoints such as profile/password management (`/api/auth/profile`, `/api/auth/change-password`), user CRUD (`/api/users/:id`), contact update/delete (`/api/contacts/:id`), campaign details/update/delete (`/api/campaigns/:id`), task updates (`/api/tasks/:id`), and marking notifications as read (`/api/notifications/:id/read`) can be added under the same REST conventions as needed during development.

---

## 13. Authentication and Authorization Flow

MarketPulse uses **stateless JWT authentication** combined with **bcrypt password hashing** and **backend role middleware**.

1. **Registration (`POST /api/auth/register`):**
   - Backend validates input fields and checks if the email already exists.
   - `bcrypt` hashes the plain-text password with a salt before saving to the `Users` collection (plain-text passwords are never stored or returned).
2. **Login (`POST /api/auth/login`):**
   - User submits email and password from the React Login page.
   - Backend finds the user by email and compares the password against the stored hash using `bcrypt.compare()`.
   - If valid, the server signs a **JWT** containing `{ userId, role }` with a secret key stored in `.env` and returns the token + safe user details (excluding password).
3. **Protected Requests & Role Authorization:**
   - React stores the token and sends `Authorization: Bearer <token>` on every API request.
   - Express `authMiddleware` verifies the JWT signature and expiration, then attaches `req.user` to the request.
   - Express `roleMiddleware(...allowedRoles)` checks if `req.user.role` is permitted for that endpoint. Unauthorized requests receive `401` (missing/invalid token) or `403` (insufficient role permission).

```mermaid
sequenceDiagram
    actor User
    participant React as React Frontend
    participant AuthMW as Express Auth & Role Middleware
    participant Controller as Express Controller
    participant DB as MongoDB (Users)

    User->>React: Enter email & password
    React->>Controller: POST /api/auth/login
    Controller->>DB: Find user by email
    DB-->>Controller: User document (hashed password + role)
    Controller->>Controller: bcrypt.compare(password, hash)
    alt Valid Credentials
        Controller-->>React: 200 OK + JWT Token + User Info
        React->>React: Store JWT & redirect to Dashboard
        React->>AuthMW: GET /api/companies (Header: Bearer JWT)
        AuthMW->>AuthMW: Verify JWT & check req.user.role
        alt Authorized Role
            AuthMW->>Controller: Forward request
            Controller-->>React: 200 OK + Company Data
        else Forbidden Role
            AuthMW-->>React: 403 Forbidden
        end
    else Invalid Credentials
        Controller-->>React: 401 Unauthorized (Error message)
    end
```

---

## 14. Website Activity Tracking and Intent Scoring Flow

### Visitor Activity Tracking
A lightweight **Demonstration Business Website** (for the fictional Jewellery ERP software company) includes 6 key elements:
- Homepage
- Product Page
- Pricing Page
- About Page
- Contact Page (Enquiry Form)
- Brochure Download Option

When a simulated company visitor (identified via a demo company selector or demonstration form) performs an action, a small JavaScript tracker sends an event payload (`companyId` / `visitorId`, `eventType`, `visitedPage`, `sessionId`, `metadata`, `timestamp`) to `POST /api/activities`.

### Backend Intent Scoring Engine
All score calculations happen **strictly on the backend** inside the Intent Scoring Service so scores cannot be tampered with from the browser:

1. **Duplicate Event Prevention:** Before adding points, the backend checks whether the same `(companyId, sessionId, eventType, visitedPage)` was already recorded recently (within the same session/cooldown window) to avoid inflated scores from accidental page refreshes.
2. **Point Allocation Rules:**

| Tracked Activity | Points Awarded |
| :--- | :---: |
| Homepage Visit | `+5` |
| Product Page Visit | `+10` |
| Pricing Page Visit | `+20` |
| Brochure Download | `+15` |
| Contact Form Submission | `+30` |
| Repeated Website Visits | `+10` |

3. **Normalization & Classification:**
   - The company's cumulative score is capped (normalized) at a maximum of **100** (`Math.min(100, totalScore)`).
   - **Score Ranges:**
     - `0 – 39`: **Low Intent**
     - `40 – 69`: **Medium Intent**
     - `70 – 100`: **High Intent**
4. **Side Effects:**
   - If the visitor submits the Contact Form, the system records the activity and can optionally create a new `Lead` (`New` stage).
   - If the company's score crosses into **High Intent (70+)**, the system saves a notification in MongoDB and emits a Socket.IO alert.

### Example Calculation (ABC Jewellery)
- Homepage Visit (`+5`) + Product Page Visit (`+10`) + Pricing Page Visit (`+20`) + Brochure Download (`+15`) + Contact Form Submission (`+30`) = **80 / 100 → High Intent**.

```mermaid
flowchart LR
    A["Visitor Action on<br/>Demo ERP Website"] --> B["POST /api/activities"]
    B --> C{"Duplicate event<br/>in current session?"}
    C -- "Yes" --> D["Log or ignore duplicate<br/>(No extra points added)"]
    C -- "No" --> E["Save Activity in<br/>Activities Collection"]
    E --> F["Add Event Points &<br/>Normalize (Max 100)"]
    F --> G["Update Company<br/>intentScore & intentLevel"]
    G --> H{"Intent Score >= 70<br/>(High Intent)?"}
    H -- "Yes" --> I["Create Notification +<br/>Emit Socket.IO Alert"]
    H -- "No" --> J["Return Updated Score<br/>to API Caller"]
    I --> J
```

---

## 15. Analytics and Notification Architecture

### Analytics Architecture (Module 7)
Instead of hardcoding numbers or downloading entire collections to React, all dashboard metrics are computed on the backend using **MongoDB Aggregation Pipelines** (`$match`, `$group`, `$count`, `$sort`, `$lookup`) filtered by the logged-in user's role:
- **8 KPI Cards:** `Total Companies`, `Total Contacts`, `Total Leads`, `High Intent Accounts`, `Active Campaigns`, `Converted Leads`, `Conversion Rate`, `Revenue Pipeline`.
- **6 Required Charts:**
  1. Leads by status (Pie/Bar)
  2. Companies by industry (Bar/Donut)
  3. Monthly lead generation (Line/Area)
  4. Campaign performance (Bar)
  5. High-intent companies (Ranked Bar/List)
  6. Sales representative performance (Grouped Bar)

### Notification Architecture (Module 8)
MarketPulse combines **persistent storage** with **real-time delivery**:
1. **Trigger Events:**
   - A company is classified as **High Intent** (`>= 70`).
   - A new **Lead** is assigned to a Sales Representative.
   - A follow-up **Task** is approaching its due date.
   - A **Lead** changes stage (e.g., `Qualified` → `Converted`).
   - A **Campaign** reaches its target metric.
2. **Delivery Pipeline:**
   - The backend Notification Service inserts a document into the `Notifications` collection (so users can view past notifications and unread status anytime).
   - At the same time, **Socket.IO** emits a `new_notification` event to that user's active socket room (`userId`), updating the React UI immediately without refreshing the page.

---

## 16. Security Considerations

To keep the platform safe and aligned with standard full-stack engineering practices:

1. **Password Security:** Passwords are hashed using `bcrypt` before saving to MongoDB and excluded (`select('-password')`) from all API responses.
2. **Backend Authentication & RBAC:** Every private endpoint verifies the JWT signature and checks user roles on the backend—frontend route guards are strictly for UX, never the sole security layer.
3. **Input & ObjectId Validation:** Request bodies are validated before database writes, and route `:id` parameters are validated with `mongoose.Types.ObjectId.isValid()` to prevent malformed query errors.
4. **Secret Management:** Database URIs, JWT signing secrets, and port configurations are stored in `.env` files and excluded from Git via `.gitignore` (with only a `.env.example` committed).
5. **Safe Error Responses:** Centralized error handling returns user-friendly messages and proper HTTP status codes without exposing database internals or stack traces.
6. **CORS & File Upload Safety:** Express CORS restricts API access to authorized frontend/demo origins, and Multer (where used) restricts accepted file types and file sizes.

---

## 17. Complete End-to-End Application Workflow

The diagram and steps below show how all modules work together in a complete B2B scenario (selling Jewellery ERP software):

```mermaid
flowchart TD
    S1["1. Admin creates Users (Sales Mgr, Reps, Marketing Mgr)<br/>and adds Companies (e.g., ABC Jewellery)"]
    S2["2. Contacts (CEO, IT Mgr) are added and linked to Companies"]
    S3["3. Visitor from ABC Jewellery browses Demo ERP Website<br/>(Home, Product, Pricing, Brochure, Contact Form)"]
    S4["4. Backend records Activities, prevents duplicates,<br/>and computes Intent Score = 80 (High Intent)"]
    S5["5. High-Intent Notification stored in MongoDB<br/>and pushed via Socket.IO"]
    S6["6. Marketing Manager creates Campaign filtering<br/>Jewellery + India + Intent >= 60 -> CampaignAccounts"]
    S7["7. Sales Manager assigns High-Intent Lead to Sales Rep;<br/>Rep gets Socket.IO notification"]
    S8["8. Sales Rep creates Follow-up Tasks, logs notes,<br/>and moves Lead to Converted"]
    S9["9. Managers monitor KPIs & 6 Charts on<br/>Analytics Dashboard via MongoDB Aggregations"]

    S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> S7 --> S8 --> S9
```

### Step-by-Step Summary for Viva / Professor Explanation
1. **Setup:** The **Admin** logs in, creates user accounts for the Sales Manager, Sales Representatives, and Marketing Manager, and registers prospective customer companies (such as *ABC Jewellery*) in the `Companies` collection.
2. **Stakeholder Mapping:** Key people (e.g., CEO, IT Manager) are added to `Contacts` and linked via `companyId`.
3. **Activity Capture:** A visitor representing *ABC Jewellery* explores the **Demonstration ERP Website**—visiting the Homepage, Product Page, Pricing Page, downloading the ERP brochure, and submitting an enquiry.
4. **Intent Scoring:** Each action sends a `POST /api/activities` request. The backend prevents duplicate counting, saves each event in `Activities`, calculates the normalized score (**80/100 → High Intent**), and updates the company record.
5. **Real-Time Alerting:** Crossing the High Intent threshold (`>= 70`) writes a `Notifications` document and alerts relevant users via **Socket.IO**.
6. **Targeted Marketing:** The **Marketing Manager** creates a campaign targeting *Jewellery* companies in *India* with `Intent Score >= 60` and size `Medium` or `Large`. Matching accounts are saved in `CampaignAccounts`.
7. **Lead Assignment & Follow-Up:** The **Sales Manager** assigns the qualified/enquiry lead to a **Sales Representative**, who receives a notification, schedules follow-up `Tasks`, records notes, and advances the lead through the 7 stages until **Converted**.
8. **Business Insights:** Management opens the **Analytics Dashboard** to review live conversion rates, revenue pipeline, high-intent accounts, campaign results, and representative performance—all powered directly by MongoDB data.

---

## Appendix: Optional Future AI Extensions (Not Mandatory for Core Build)

As outlined in Section 12 of the project specification, the following AI capabilities may be added **only after** the core MERN platform is complete:
- **AI-Powered Account Summary:** Summarize a company's activity timeline into a short natural-language insight using an LLM API.
- **AI Sales Assistant:** Answer natural-language rep queries (e.g., *"Which companies should I contact today?"*) based on database activity.
- **Natural Language Search:** Convert plain-English queries into MongoDB filter parameters.
- **Advanced Intent Scoring:** Factor in activity recency, frequency, company size, and historical conversion patterns.
- **AI Campaign Generator:** Draft campaign descriptions and outreach copy using an LLM.
