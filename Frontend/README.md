# Frontend (React + TypeScript)

Frontend for the User Management system.

## Tech Stack

- React 19
- TypeScript
- Vite
- Bootstrap 5 / React-Bootstrap
- React Router

## Features

- Login and signup pages with validation
- JWT-based authenticated flow
- Role-based route guards (`User` / `Admin`)
- Admin dashboard to:
  - View all users
  - Edit users
  - Delete users
- Admin protection rules:
  - Admin users cannot be deleted
  - Existing admin role cannot be changed to user

## Environment

Create a local env file:

```bash
cp .env.example .env
```

Default value:

```env
VITE_API_BASE_URL=https://localhost:7227/api/v1
```

## Run

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` by default.

## Build

```bash
npm run build
```
