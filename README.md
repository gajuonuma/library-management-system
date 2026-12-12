# Library Management System

A full-stack library management application built with NestJS, TypeScript, Prisma ORM, PostgreSQL, React, and Vite. It provides a public book catalogue, authentication, reading-list functionality, borrowing requests, and library-space reservations through a weekly booking calendar.

The project is aligned with **United Nations Sustainable Development Goal 4 (SDG 4: Quality Education)**. By making library resources easier to discover and providing tools for borrowing and reserving study spaces, the application supports access to learning resources. This describes the project's intended contribution; it is not a claim of measured educational impact.

## Live application

- **Frontend:** https://library-management-system-three-indol.vercel.app/
- **Backend API:** https://library-management-system-odv7.onrender.com

The frontend is deployed on Vercel and the NestJS API is deployed on Render. The API uses a PostgreSQL database hosted on Neon.

The live catalogue and weekly booking calendar were opened and checked after deployment on 12 December 2026. The catalogue displayed the seeded books, and the calendar displayed saved bookings and rejected a sequential overlapping booking. This is a smoke check, not a claim that every production workflow has been fully regression-tested.

> **Hosting note:** The backend uses Render's free instance. It may spin down after inactivity, so the first request after a period of inactivity can take longer while the service starts.

## Features

- Browse and search the public book catalogue.
- View individual book details.
- Register and log in using JWT authentication.
- Add books to and remove books from a reading list.
- Submit and manage book borrow requests through the API.
- Apply role-based access control for patron and librarian operations.
- View active library spaces.
- Request library-space reservations through a weekly calendar.
- Validate incoming API data and reject sequential overlapping space bookings.

The reading list is stored in the browser's `localStorage`; it is not currently stored in PostgreSQL or synchronized between devices or user accounts.

The weekly calendar is the project's advanced feature. It connects the booking API to a visual weekly interface for viewing availability and submitting space reservations.

## Technology stack

### Backend
- Node.js
- NestJS
- TypeScript
- Prisma ORM 7
- PostgreSQL (Neon)
- Passport and JSON Web Tokens
- class-validator and class-transformer

### Frontend
- React
- React Router
- Vite

### Testing
- Jest
- NestJS testing utilities
- Supertest

### Hosting
- Vercel for the frontend
- Render for the backend API
- Neon for PostgreSQL

## Repository structure

```text
library-management-system/
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   ├── seed.ts
│   │   └── seed-spaces.ts
│   ├── src/
│   ├── test/
│   └── package.json
├── client/
│   ├── src/
│   └── package.json
├── docs/
│   └── postman_collection.json
├── CONTRIBUTIONS.md
├── DEPLOYMENT.md
└── README.md
```

## Requirements

- Node.js and npm
- A PostgreSQL database
- Git

## Local setup

### 1. Clone the repository

```bash
git clone https://github.com/gajuonuma/library-management-system.git
cd library-management-system
```

### 2. Configure the API

```bash
cd api
npm install
```

Copy the example environment file:

```bash
cp .env.example .env
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Set the following values in `api/.env`:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `LIBRARIAN_NAME` | Librarian account name used by the seed process |
| `LIBRARIAN_EMAIL` | Librarian account email used by the seed process |
| `LIBRARIAN_PASSWORD` | Librarian account password used by the seed process |

Use your own values. Do not commit `.env` files or expose production credentials.

### 3. Prepare and seed the database

From the `api/` directory, apply the Prisma migrations:

```bash
npx prisma migrate dev --config prisma7.config.ts
```

Generate the Prisma client:

```bash
npx prisma generate --config prisma7.config.ts
```

Seed the catalogue:

```bash
npx prisma db seed --config prisma7.config.ts
```

The catalogue seed creates four genres and sixteen sample books. Seed the library spaces separately:

```bash
npx tsx prisma/seed-spaces.ts
```

### 4. Start the backend

From `api/`:

```bash
npm run start:dev
```

The API listens on port `3000` by default, or on the port supplied through the `PORT` environment variable.

### 5. Configure and start the frontend

Open another terminal at the repository root:

```bash
cd client
npm install
```

Create `client/.env` and set the API base URL:

```dotenv
VITE_API_URL=http://localhost:3000
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite. The API and frontend must both be running for the complete application workflow.

## API route groups

| Route | Purpose |
|---|---|
| `/books` | Public catalogue and librarian book-management operations |
| `/auth/register` | User registration |
| `/auth/login` | User login |
| `/borrow-requests` | Borrow-request operations |
| `/bookings` | Space reservations and librarian booking access |
| `/bookings/calendar?start=YYYY-MM-DD&end=YYYY-MM-DD` | Calendar booking data for a date range |
| `/bookings/spaces` | Active library spaces |

Protected routes require a valid JWT. Librarian-only operations additionally require the librarian role. See the controllers in `api/src/` and the Postman collection at `docs/postman_collection.json` for request details.

## Tests and build verification

The following checks were run locally on 12 December 2026:

| Check | Result |
|---|---|
| Backend production build | Passed |
| Backend unit tests | 3 suites; 7 tests passed |
| Backend end-to-end tests | 1 suite; 8 tests passed |
| Frontend production build | Passed |

Run the backend unit tests:

```bash
cd api
npm test -- --runInBand
```

Run the backend end-to-end tests:

```bash
npm run test:e2e -- --runInBand
```

Build the backend:

```bash
npm run build
```

Build the frontend:

```bash
cd client
npm run build
```

The tests cover selected catalogue, authorization, booking validation, and fine-calculation behaviour. They do not cover every possible user journey or production failure mode.

## Known limitations

- The reading list is browser-local and does not synchronize across devices or accounts.
- Booking availability is checked before a booking is created. Simultaneous requests can still create a race condition; the current implementation should not be described as fully concurrency-safe.
- The API currently enables CORS broadly. For a hardened production deployment, restrict allowed origins to the deployed frontend and any explicitly required development origins.
- Render's free service may have a cold-start delay after inactivity.
- Production smoke checks have covered the catalogue and booking calendar, but a complete production regression of registration, login, borrowing, returns, and all librarian operations remains outstanding.

## Screenshots

Add genuine screenshots of the deployed application before final submission. Recommended captures:

1. Book catalogue showing the search interface and book cards.
2. Book detail page.
3. Login or registration page.
4. Weekly space-booking calendar showing the week navigation and booking entries.

Screenshots should be saved in the repository (for example, under `docs/screenshots/`) and embedded here using their actual committed file paths. No illustrative or placeholder screenshots are presented as production evidence.

## Documentation

- [Deployment guide](DEPLOYMENT.md)
- [Individual contribution log](CONTRIBUTIONS.md)
- [Postman collection](docs/postman_collection.json)
