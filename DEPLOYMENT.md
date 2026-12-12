# Deployment Record

**Project:** Library Management System  
**Repository:** https://github.com/gajuonuma/library-management-system  
**Deployment date:** 12 December 2026  
**Deployment branch:** `godswill`

## 1. Deployment architecture

The application uses three services:

| Component | Platform | Purpose |
|---|---|---|
| Frontend | Vercel | Hosts the React application |
| Backend API | Render | Hosts the NestJS application |
| Database | Neon | Hosts the PostgreSQL database |

### Production URLs

- **Frontend:** https://library-management-system-three-indol.vercel.app/
- **Backend:** https://library-management-system-odv7.onrender.com
- **Database:** Neon PostgreSQL (connection details are stored as environment variables and are not committed to this repository).

## 2. Backend deployment — Render

The Render service was configured with:

- Repository: `gajuonuma/library-management-system`
- Branch: `godswill`
- Root directory: `api/`
- Runtime: Node.js
- Build command:

```bash
npm install --include=dev && npx prisma generate --config prisma7.config.ts && npm run build
```

- Start command:

```bash
node dist/main.js
```

### Environment variables

The following environment variables were configured in Render:

- `DATABASE_URL` — Neon PostgreSQL connection string.
- `JWT_SECRET` — Secret used to sign authentication tokens.

Secrets and database credentials are not included in this document or committed to Git.

### Deployment result

The deployment completed successfully on 12 December 2026.

The build installed the dependencies, generated the Prisma Client, and completed the NestJS build. The application started successfully, and Render reported that the service was live.

**Backend URL:** https://library-management-system-odv7.onrender.com

## 3. Frontend deployment — Vercel

The Vercel project was configured with:

- Repository: `gajuonuma/library-management-system`
- Branch: `godswill`
- Root directory: `client/`
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

The following environment variable was configured for Production, Preview and Development:

```dotenv
VITE_API_URL=https://library-management-system-odv7.onrender.com
```

### Deployment result

Vercel reported a successful production deployment.

**Frontend URL:** https://library-management-system-three-indol.vercel.app/

## 4. Database deployment — Neon

The application uses a PostgreSQL database hosted on Neon.

The database schema is managed with Prisma. The existing database migrations were applied during development, and the database was used by the deployed application.

Database connection credentials are stored in environment variables. They must not be committed to the repository.

## 5. Verification and testing

The following checks were completed locally on 12 December 2026:

| Check | Result |
|---|---|
| Backend production build | Passed |
| Backend unit tests | 7 tests passed |
| Backend end-to-end tests | 8 tests passed |
| Frontend production build | Passed |

Production smoke checks confirmed that:

- The deployed frontend loaded the book catalogue.
- The catalogue displayed the seeded books.
- The space-booking calendar loaded booking information.
- An overlapping booking request was rejected with an availability error.
- A booking request displayed a success message.

These checks do not constitute a complete production regression test of every authentication, borrowing, librarian and booking workflow.

## 6. Deployment considerations and known limitations

- **Render free-tier cold starts:** The backend may take additional time to respond after a period of inactivity.
- **Booking concurrency:** Sequential booking conflict checks were verified, but simultaneous requests may still create a race condition. The current implementation should not be described as concurrency-safe.
- **CORS:** The backend currently uses a broad CORS configuration. Production deployment should restrict allowed origins to the frontend domain.
- **Reading list storage:** Reading-list data is stored in browser `localStorage`, rather than being synchronised through the backend.
- **Production verification:** The catalogue and selected booking behaviours were checked in production. Not every application workflow has been independently verified after deployment.

## 7. Deployment maintenance

For future deployments:

1. Make and test changes locally.
2. Commit and push the changes to the deployment branch.
3. Check the relevant deployment on Render or Vercel.
4. Confirm that the deployment completes successfully.
5. Recheck the affected application functionality.

Keep environment variables and credentials in the hosting platforms' environment settings and local `.env` files. Do not commit real secrets to Git.

