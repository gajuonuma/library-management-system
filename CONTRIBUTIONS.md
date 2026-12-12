# Contributions

## Project Overview

This repository contains the Library Management System developed as an individual software engineering project.

The implementation covers the backend API, database structure, frontend application, authentication, borrowing workflow, and weekly library-space booking calendar.

## Individual Contributions

The following work was completed as part of the project:

### Database and Backend

- Designed the Prisma data models for users, roles, genres, books, borrow requests, library spaces, and bookings.
- Implemented the NestJS application modules and API endpoints.
- Implemented user registration and login using JWT authentication.
- Added role-based authorization for librarian-protected operations.
- Implemented book catalogue operations.
- Implemented the borrow-request workflow and fine calculation.
- Implemented library-space booking and availability checks.
- Added request validation and database migrations.
- Added seed data for genres, books, and library spaces.

### Frontend

- Implemented the React application structure and navigation.
- Built the public book catalogue and book detail pages.
- Implemented login and registration pages.
- Added reading-list functionality.
- Built the weekly library-space booking calendar.
- Connected frontend workflows to the backend API.

### Testing and Verification

- Added unit tests for application, booking-service, and fine-calculation behaviour.
- Added end-to-end HTTP tests covering catalogue access, authentication and authorization, calendar validation, and booking payload validation.
- Ran backend and frontend production builds.
- Investigated and corrected the Jest module-resolution issue affecting the Prisma-generated client during end-to-end testing.

## Verification Results

The following results were obtained locally on 12 December 2026:

| Check | Result |
|---|---|
| Backend production build | Passed |
| Backend unit tests | 3 suites, 7 tests passed |
| Backend end-to-end tests | 1 suite, 8 tests passed |
| Frontend production build | Passed |

The latest verified implementation commit before this documentation update was:

`5099b80 test: add API integration coverage - verify catalogue and access controls`

The work was maintained on the `godswill` branch.

## Collaboration and Peer Review

This project was completed individually.

No additional team members, independent pull-request reviewers, or peer evaluations are claimed in this document.

If the assessment rubric requires multiple contributors, task allocation, peer reviews, or evidence of collaborative development, those requirements have not been demonstrated by this individual contribution record.

Any such assessment requirement should be discussed honestly with the facilitator.

## Outstanding Work

At the time of this record:

- Production deployment has not been verified.
- Live frontend and backend URLs have not yet been recorded.
- Deployment screenshots and production verification evidence remain outstanding.

These items should be updated only after the work has actually been completed.

