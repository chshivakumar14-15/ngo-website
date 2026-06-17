# HopeForward Foundation — NGO Website (Full Stack)

A complete, professional NGO website built as a **Figma-task-to-production** exercise: it starts from the 5 features identified in the design brief and implements them as a real, working full-stack web application — frontend, backend, and live API connection.

---

## 1. Project Description (for your presentation)

**Objective:** Identify and design the essential features an NGO website needs, then implement them as a functioning website to demonstrate how the foundation's real site could work.

**The 5 features identified and built:**

| # | Feature | What it does |
|---|---------|---------------|
| 1 | **Impact Showcase** | Animated counters showing families reached, students enrolled, surgeries funded, and % of funds reaching the ground — builds donor trust through transparency. |
| 2 | **Active Campaigns** | Live fundraising campaigns with progress bars (raised vs. goal), categorized by cause (education, healthcare, livelihood), so visitors see exactly where money is needed right now. |
| 3 | **Donation Portal** | A working donation form — pick a quick amount or enter a custom one, choose one-time or monthly, allocate to a specific cause, and submit. The submission is sent to a real backend API and recorded. |
| 4 | **Volunteer Sign-Up Form** | A full registration form (name, contact, city, skill, availability) that validates input and saves the application to the backend — the same pattern an NGO would use to manage its volunteer pipeline. |
| 5 | **Testimonials / Stories** | A rotating carousel of beneficiary and volunteer stories, humanizing the organisation's impact. |

**Bonus feature added beyond the brief:** a newsletter subscription section, since most real NGO sites also need a way to keep occasional visitors engaged long-term.

**Why this matters for the foundation:** these are the five features that consistently appear across well-run NGO websites (Akshaya Patra, Smile Foundation, Charity:Water, etc.) because each maps to a different stage of the donor/volunteer journey — *Impact* builds trust, *Campaigns* creates urgency, *Donate* converts that trust into action, *Volunteer* converts interest into hands-on involvement, and *Stories* sustains emotional connection.

---

## 2. Architecture — How Frontend and Backend Are Connected

```
┌─────────────────────────┐         HTTP requests          ┌──────────────────────────┐
│   FRONTEND (public/)    │ ───────────────────────────────▶│   BACKEND (server/)      │
│  index.html / style.css │   fetch('/api/donations')        │   Express.js REST API    │
│  main.js                │◀─────────────────────────────── │   server/server.js       │
└─────────────────────────┘      JSON responses              └──────────┬───────────────┘
                                                                          │
                                                                          ▼
                                                              ┌──────────────────────────┐
                                                              │  server/data/*.json       │
                                                              │  (donations, volunteers,  │
                                                              │   newsletter records)     │
                                                              └──────────────────────────┘
```

- The **Express server** (`server/server.js`) serves the static frontend (the `public/` folder) **and** exposes a REST API under `/api/...` — both run from a single process on one port, so there's no separate frontend server needed.
- The **frontend JavaScript** (`public/js/main.js`) uses the browser's `fetch()` API to call these endpoints when a user submits the donation form, the volunteer form, or the newsletter form.
- Data is persisted using a lightweight **JSON file store** (`server/models/jsonStore.js`) — no external database setup is required to run the project, which keeps it simple. The code is structured (`controllers/`, `routes/`, `models/`) so it could be upgraded to MongoDB or PostgreSQL later by changing only the model layer.

### API Endpoints

| Method | Endpoint            | Purpose                          |
|--------|----------------------|-----------------------------------|
| GET    | `/api/health`         | Server health check               |
| POST   | `/api/donations`      | Submit a donation                  |
| GET    | `/api/donations`      | List all donations (reporting)     |
| POST   | `/api/volunteers`     | Submit a volunteer application     |
| GET    | `/api/volunteers`     | List all volunteer applications    |
| POST   | `/api/newsletter`     | Subscribe an email                 |
| GET    | `/api/newsletter`     | List all subscribers               |

You can test these directly using `server/api-tests.http` (see Section 4).

---

## 3. Folder Structure

```
ngo-website/
├── .env.example          # Template for environment variables
├── .gitignore
├── package.json          # Dependencies & npm scripts
├── README.md
├── .vscode/
│   ├── launch.json        # One-click "Run and Debug" config for VS Code
│   └── extensions.json    # Recommended VS Code extensions
├── public/                # ── FRONTEND ──
│   ├── index.html
│   ├── css/style.css
│   └── js/main.js
└── server/                # ── BACKEND ──
    ├── server.js           # Entry point
    ├── api-tests.http      # Ready-made API test requests
    ├── config/index.js     # Environment config
    ├── routes/             # URL → controller mapping
    │   ├── donations.js
    │   ├── volunteers.js
    │   └── newsletter.js
    ├── controllers/        # Business logic & validation
    │   ├── donationController.js
    │   ├── volunteerController.js
    │   └── newsletterController.js
    ├── models/
    │   └── jsonStore.js     # Lightweight JSON file persistence
    ├── middleware/
    │   ├── errorHandler.js
    │   └── requestLogger.js
    └── data/                # Auto-created JSON "database" files
        ├── donations.json
        ├── volunteers.json
        └── newsletter.json
```

---

## 4. Running the Project in VS Code

### Step 1 — Open the project
```bash
cd ngo-website
code .
```

### Step 2 — Install dependencies
Open a terminal inside VS Code (`` Ctrl+` `` or `` Cmd+` ``) and run:
```bash
npm install
```

### Step 3 — Set up environment variables
```bash
cp .env.example .env
```
(On Windows Command Prompt use `copy .env.example .env` instead.)

### Step 4 — Run the server

**Option A — normal start:**
```bash
npm start
```

**Option B — development mode (auto-restarts on file changes):**
```bash
npm run dev
```

**Option C — VS Code debugger:** Press `F5`, or open the "Run and Debug" panel and click ▶ on **"Run HopeForward Server"**. This uses the included `.vscode/launch.json` config.

### Step 5 — View the website
Open your browser at:
```
http://localhost:5000
```

### Step 6 — Test the API (optional, for the presentation demo)
Install the **REST Client** extension in VS Code (recommended automatically via `.vscode/extensions.json`), then open `server/api-tests.http` and click **"Send Request"** above any example to see live responses.

---

## 5. Tech Stack

- **Frontend:** HTML5, CSS3 (custom, no framework — Playfair Display + Inter fonts), vanilla JavaScript (fetch API, IntersectionObserver for animated counters)
- **Backend:** Node.js, Express.js
- **Data storage:** JSON file store (swappable for MongoDB/PostgreSQL)
- **Dev tooling:** nodemon, dotenv, cors

## 6. Possible Next Steps (good talking points for Q&A)

- Replace the JSON file store with MongoDB (Mongoose) or PostgreSQL for real production scale.
- Integrate a real payment gateway (Razorpay/Stripe) into the donation flow.
- Add an admin dashboard to view/manage donations and volunteer applications (the `GET` endpoints already return the data needed for this).
- Add email confirmations (e.g., via Nodemailer) when someone donates, volunteers, or subscribes.
- Deploy to a host like Render, Railway, or Vercel (frontend) + Render (backend).
