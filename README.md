# Library Management System

A full-stack library management application built with NestJS, Prisma ORM, PostgreSQL, React, and Vite. The application supports book catalogue browsing, user authentication, reading lists, borrowing workflows, and library-space reservations through a weekly booking calendar.

## Features

- Browse and search the public book catalogue.
- View individual book details and genre information.
- Register and log in using JWT authentication.
- Maintain a reading list.
- Submit and manage book borrow requests.
- Apply role-based access control for patrons and librarians.
- View available library spaces.
- Request library-space reservations through a weekly calendar.
- Validate API requests and prevent conflicting space bookings under normal sequential request conditions.

## Technology Stack

**Backend**
- Node.js
- NestJS
- TypeScript
- Prisma ORM 7
- PostgreSQL
- Passport and JWT
- class-validator and class-transformer

**Frontend**
- React
- React Router
- Vite

**Testing**
- Jest
- ts-jest
- NestJS testing utilities
- Supertest

## Project Structure

```text
library-management-system/
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   ├── test/
│   ├── .env.example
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
- PostgreSQL database
- Git

## Local Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/gajuonuma/library-management-system.git
cd library-management-system
```

### 2. Configure the backend

```bash
cd api
npm install
```

Create the environment file:

```bash
cp .env.example .env
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Configure the following variables in `api/.env`:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `LIBRARIAN_NAME` | Librarian account name used by the seed process |
| `LIBRARIAN_EMAIL` | Librarian account email used by the seed process |
| `LIBRARIAN_PASSWORD` | Librarian account password used by the seed process |

Use your own secure values. Do not commit `.env` or expose production credentials.

### 3. Configure the database

From the `api/` directory, apply the migrations:

```bash
npx prisma migrate dev --config prisma7.config.ts
```

Generate the Prisma client:

```bash
npx prisma generate --config prisma7.config.ts
```

Run the catalogue seed:

```bash
npx prisma db seed --config prisma7.config.ts
```

The catalogue seed creates four genres and sixteen sample books.

The project also includes a separate seed script for library spaces:

```bash
npx tsx prisma/seed-spaces.ts
```

### 4. Start the backend

From `api/`:

```bash
npm run start:dev
```

The API uses port `3000` by default unless another port is supplied through the `PORT` environment variable.

### 5. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite.

Both the frontend and backend must be running for the complete application workflow.

## API Route Groups

| Route | Purpose |
|---|---|
| `/books` | Public book catalogue and librarian book management |
| `/auth` | Registration and login |
| `/borrow-requests` | Book borrowing workflow |
| `/bookings` | Library-space reservations and calendar |

Protected endpoints require authentication. Librarian-only operations additionally require the appropriate user role.

For request examples, consult the Postman collection in `docs/postman_collection.json` and the API controllers in `api/src/`.

## Testing and Build Verification

The following results were obtained locally on 12 December 2026.

| Verification | Result |
|---|---|
| NestJS production build | Passed |
| Backend unit tests | 3 suites, 7 tests passed |
| Backend end-to-end tests | 1 suite, 8 tests passed |
| Vite production build | Passed |

Run backend unit tests:

```bash
cd api
npm test -- --runInBand
```

Run backend end-to-end tests:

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

These are local verification results. They do not represent verification of a hosted production deployment.

## Live Application

**Deployment status: Pending.**

- Frontend: Not yet deployed.
- Backend API: Not yet deployed.

Live URLs will be added here after deployment and verification.

## Screenshots

Application screenshots will be added after capturing the actual running application.

## Documentation

- [Deployment Guide](DEPLOYMENT.md)
- [Contributions](CONTRIBUTIONS.md)

