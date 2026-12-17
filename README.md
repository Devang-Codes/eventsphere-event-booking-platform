:::writing{variant="document" id="58321"}
# 🎟️ EventSphere — Event Booking Platform

**A Full-Stack Event Discovery & Booking Application | React · Vite · Node.js · Express**

EventSphere is a responsive event discovery and ticket registration platform developed for the Sqrock IT Solutions Web Development Internship, Phase 1. Users can explore upcoming events, search and filter listings, view event details, and reserve demo tickets. Organizers can manage event listings and review reservations through a protected dashboard.

<p align="center">

  **🌐 Live Demo:** [Launch EventSphere](https://eventsphere-frontend-mh96.onrender.com)

  **💻 GitHub Repository:** [Devang-Codes/eventsphere-event-booking-platform](https://github.com/Devang-Codes/eventsphere-event-booking-platform)

</p>

---

## ✨ Features

### 🎫 Event Discovery

- **Event Listings:** Browse featured and upcoming events.
- **Search:** Find events by title, venue, or city.
- **Category Filters:** Filter events using dynamically generated categories.
- **Date Filters:** Browse all events, upcoming events, or events happening this month.
- **Event Type Filters:** Filter listings by event type.
- **Sorting:** Sort events by soonest date or ticket price.
- **Event Details:** View descriptions, schedules, organizers, venues, dates, and ticket information.

### 📝 Demo Booking System

- **Booking Form:** Submit name, email, phone number, and ticket quantity.
- **Form Validation:** Browser-side and server-side validation.
- **Ticket Quantity:** Reserve between 1 and 8 demo tickets.
- **Booking Confirmation:** Receive a unique booking reference after confirmation.
- **Booking Lookup:** Retrieve a reservation using both the registered email address and booking reference.

### 🛡️ Organizer Dashboard

- Protected organizer access.
- Review customer reservations.
- Publish new events.
- Hide existing event listings.
- Signed administrator session tokens with an eight-hour expiry.

### 🎨 User Experience

- Responsive desktop, tablet, and mobile layouts.
- Dark and light themes.
- Loading, empty, error, and confirmation states.
- Keyboard skip link and visible focus styles.
- Branded favicon, page metadata, and custom 404 page.
- Responsive navigation, footer, contact, legal, and social-sharing links.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite |
| Backend | Node.js, Express.js |
| Database / Storage | JSON file storage |
| Styling | CSS, Responsive Breakpoints |
| Authentication | Signed Administrator Session Tokens |
| Architecture | REST API |

### Key Technical Details

- React 18 frontend powered by Vite.
- Express backend for event and booking operations.
- JSON-based storage for event and demo booking records.
- Server-side booking and form validation.
- Environment-based organizer credentials and JWT secret.
- Responsive layouts with dark and light themes.

---

## ⚙️ Requirements

- **Node.js:** Version 20 or newer.
- **npm:** Installed with Node.js.
- **Visual Studio Code:** Recommended code editor.

---

## 🚀 Installation & Setup

Follow these steps to run EventSphere locally on Windows.

### 1. Extract and Open the Project

Extract the project ZIP and open the `eventsphere` folder in Visual Studio Code.

### 2. Install Dependencies

Open Terminal 1 in the project root:

```powershell
npm install
```

### 3. Configure Environment Variables

Create your local environment file:

```powershell
Copy-Item .env.example .env
notepad .env
```

Update the following values in `.env`:

- `ADMIN_EMAIL` — Your private organizer login email.
- `ADMIN_PASSWORD` — Your private organizer password.
- `JWT_SECRET` — A long, randomly generated secret.
- `CLIENT_ORIGIN` — Keep the local development value from `.env.example`.
- `VITE_API_URL` — Keep the local development value from `.env.example`.

**Important:** Replace demonstration credentials before deployment. Never upload `.env` or backend secrets to GitHub.

### 4. Start the Backend API

Open Terminal 1:

```powershell
npm run server
```

Expected startup message:

```text
EventSphere API running at http://localhost:5000
```

API health check:

**http://localhost:5000/api/health**

### 5. Start the Frontend

Open Terminal 2 in the same project folder:

```powershell
npm run client:dev
```

Open the application:

**http://localhost:5173**

Keep both terminals running while using the application. Stop the processes using `Ctrl + C`.

---

## 🔐 Organizer Dashboard

To access organizer functionality:

1. Select **Organizer access** in the page footer.
2. Sign in using the email and password configured in `.env`.
3. Review reservations, publish new events, or hide existing listings.

The sample values in `.env.example` are demonstration defaults. Replace them before deployment and restart the backend after changing `.env`.

---

## 🔎 Booking Lookup

After submitting a demo reservation:

1. Copy the unique booking reference displayed on the confirmation page.
2. Open **My bookings**.
3. Enter the email address used during booking.
4. Enter the corresponding booking reference.

Both values are required to retrieve the reservation. This prevents someone from accessing a customer's booking using only their email address.

---

## 🔌 API Overview

| Method | Endpoint | Access / Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/events` | List events; supports category, type, from, to, and q filters |
| GET | `/api/events/:id` | Retrieve event details |
| POST | `/api/bookings` | Create a demo reservation |
| GET | `/api/bookings?email=...&reference=...` | Retrieve booking using both verification values |
| POST | `/api/admin/login` | Organizer sign in |
| GET | `/api/admin/bookings` | View bookings; administrator token required |
| POST | `/api/admin/events` | Publish an event; administrator token required |
| DELETE | `/api/admin/events/:id` | Hide an event; administrator token required |

---

## 🧪 Testing Checklist

Before deployment, verify the following workflows:

- [ ] Start the backend and frontend in separate terminals.
- [ ] Confirm event cards load on the homepage.
- [ ] Search by event title, venue, and city.
- [ ] Test category, event type, and date filters.
- [ ] Test both sorting options.
- [ ] Open an event and inspect its details and schedule.
- [ ] Submit a reservation with valid information.
- [ ] Test invalid email, short phone number, and invalid ticket quantity.
- [ ] Retrieve a booking using the correct email and reference.
- [ ] Verify that incorrect email or reference values are denied.
- [ ] Sign in as organizer and review bookings.
- [ ] Publish a new event and hide an existing event.
- [ ] Check the layout at 390px mobile width, tablet, and desktop.
- [ ] Test privacy, terms, contact, and social-sharing links.
- [ ] Verify the branded 404 page using an invalid URL.
- [ ] Run the production build.

---

## 📦 Production Build & Deployment

### Build the Frontend

Run:

```powershell
npm run build
```

Vite generates the production frontend in the `dist/` directory.

### Deployment Configuration

For deployment, configure:

**Frontend environment variable:**

```text
VITE_API_URL=https://your-backend-domain.example/api
```

**Backend environment variables:**

- `PORT`
- `CLIENT_ORIGIN`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `JWT_SECRET`

Make sure `CLIENT_ORIGIN` matches the deployed frontend origin.

**Security:** Never place backend secrets in frontend environment variables.

---

## ⚠️ Data Storage & Project Limitations

EventSphere is a portfolio demonstration, not a production ticketing platform.

- Sample event names and prices are illustrative.
- Reservations are demo records only.
- No real payment processing is implemented.
- The application does not issue real admission tickets.
- The server creates `server/data/store.json` on first run.
- JSON storage is excluded from Git.
- Some free hosting services use temporary filesystems, so records may be lost after a restart or redeployment.

For a production ticketing service, use a managed database and persistent storage.

---

## 👨‍💻 Developer

**Developed by Devang Shelar**

- GitHub: [Devang-Codes](https://github.com/Devang-Codes)
- Project Repository: [EventSphere — Event Booking Platform](https://github.com/Devang-Codes/eventsphere-event-booking-platform)
- Live Application: [EventSphere Live Demo](https://eventsphere-frontend-mh96.onrender.com)

---

<p align="center">

  **⭐ If you find this project interesting, consider giving the repository a star!**

  *EventSphere — Discover events. Create experiences.*

</p>
:::
