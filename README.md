# EventSphere | Event booking and management platform

EventSphere is a responsive event discovery and ticket registration application for the Sqrock IT Solutions Web Development Internship, Phase 1, Task 3.

This is a portfolio demonstration. The sample events and prices are illustrative. The application records demo reservations only. It does not collect payments or issue real admission tickets.

## Requirement coverage

| Internship requirement | Implementation |
|---|---|
| Attractive homepage with hero and banner | Branded hero, event discovery and clear primary action |
| Featured and upcoming events | Featured cards and event listing |
| Event categories | Category chips generated from event data |
| Event information | Poster, name, date, time, venue, city, type, category and ticket price |
| Event details | Full description, schedule, organizer and venue |
| Ticket booking form | Name, email, phone and ticket quantity |
| Form validation | Browser validation and server validation |
| Search | Event name, venue and city |
| Category filter | Implemented |
| Date filter | Any date, upcoming only and this month |
| Event type filter | Dynamic filter from event data |
| Responsive design | Desktop, tablet and mobile layouts; verify at 390px before submission |
| Navigation and footer | Responsive navigation, contact, legal pages and social sharing links |
| Documentation and source | Complete source, setup guide, API list and project structure |

## Features

- Browse upcoming event listings and open a detailed event view.
- Search by event title, venue or city.
- Filter by category, event type and date.
- Sort by soonest event or ticket price.
- Reserve between one and eight demo tickets.
- Receive a unique booking reference after confirmation.
- Retrieve a booking using both its email address and booking reference.
- Organizer dashboard to review bookings, publish events and hide listings.
- Signed administrator session token with an eight hour expiry.
- Dark and light themes.
- Loading, empty, error and confirmation states.
- Responsive layout, keyboard skip link, visible focus styles, branded favicon, metadata and branded 404 page.

## Technology

- React 18 and Vite
- Node.js and Express
- JSON file storage for demo data
- CSS with responsive breakpoints

## Requirements

- Node.js 20 or newer
- npm

## Run on Windows using PowerShell

1. Extract the ZIP file.
2. Open the extracted `eventsphere` folder in VS Code.
3. Open Terminal 1 in the project root and install dependencies:

```powershell
npm install
```

4. Create your local environment file:

```powershell
Copy-Item .env.example .env
notepad .env
```

5. In `.env`, change `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `JWT_SECRET`. Use a long random value for `JWT_SECRET`. Keep `.env` private and never upload it to GitHub. For local development, keep `CLIENT_ORIGIN` and `VITE_API_URL` as shown in `.env.example`.

6. Start the backend in Terminal 1:

```powershell
npm run server
```

You should see:

```text
EventSphere API running at http://localhost:5000
```

7. Open Terminal 2 in the same project folder and start the frontend:

```powershell
npm run client:dev
```

8. Open `http://localhost:5173` in your browser. Check the API at `http://localhost:5000/api/health`.

Keep both terminals open while using the application. Stop each process with `Ctrl+C`.

## Organizer dashboard

1. Select **Organizer access** in the page footer.
2. Sign in with the email and password you configured in `.env`.
3. Review reservations, publish a new event or hide an existing event.

The sample values in `.env.example` are demonstration defaults only. Replace them before deployment. Restart the backend after changing `.env`.

## Booking lookup

After making a demo booking, copy the booking reference shown on the confirmation page. Open **My bookings** and enter both the email address used for the booking and its reference. Requiring both values prevents someone from viewing a customer's booking using only their email address.

## Production build

Run:

```powershell
npm run build
```

Vite writes the frontend build to `dist`.

For deployment, configure the frontend environment variable `VITE_API_URL` to the deployed backend API URL, for example:

```text
https://your-backend-domain.example/api
```

Configure the backend environment variables `PORT`, `CLIENT_ORIGIN`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `JWT_SECRET` in the hosting provider. `CLIENT_ORIGIN` must match the deployed frontend origin. Do not place backend secrets in frontend environment variables.

## Data storage limitation

The server creates `server/data/store.json` on first run. This JSON file stores event and booking demo records and is excluded from Git. Local records remain on the same machine. Some free hosting services use temporary filesystems, so records can be lost after a restart or redeployment. Use a managed database and persistent storage for a production ticketing service.

## API routes

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/events` | List events; supports category, type, from, to and q query parameters |
| GET | `/api/events/:id` | Get one event |
| POST | `/api/bookings` | Create a demo booking |
| GET | `/api/bookings?email=...&reference=...` | Retrieve booking with both verification values |
| POST | `/api/admin/login` | Organizer sign in |
| GET | `/api/admin/bookings` | View bookings; administrator token required |
| POST | `/api/admin/events` | Create event; administrator token required |
| DELETE | `/api/admin/events/:id` | Hide event; administrator token required |

## Suggested test checklist

- [ ] Start the API and frontend in separate terminals.
- [ ] Open the homepage and check that event cards load.
- [ ] Search using an event title, venue and city.
- [ ] Test category, type and date filters individually and together.
- [ ] Test both sorting options.
- [ ] Open an event and inspect its details and schedule.
- [ ] Submit a booking with valid details.
- [ ] Try invalid email, short phone number and invalid ticket quantity.
- [ ] Copy the booking reference and retrieve the booking with the matching email.
- [ ] Try a wrong email or reference and confirm access is denied.
- [ ] Sign in as organizer and review bookings.
- [ ] Publish a new event and hide an event.
- [ ] Check the page at 390px mobile width, tablet and desktop.
- [ ] Test the privacy, terms, contact and social sharing links.
- [ ] Visit an invalid URL and confirm the branded 404 page appears.
- [ ] Run `npm run build` before uploading and deployment.

## Project structure

```text
eventsphere/
  public/
    404.html
    favicon.svg
    privacy.html
    terms.html
  server/
    index.js
    data/                 # created at runtime; excluded from Git
  src/
    App.jsx
    main.jsx
    styles.css
  .env.example
  .gitignore
  index.html
  package.json
  vite.config.js
```
