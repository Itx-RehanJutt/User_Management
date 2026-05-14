# User Management

Full-stack user management system with:

- Frontend: React + TypeScript + Bootstrap
- Backend: ASP.NET Core (.NET 10) + EF Core + SQL Server
- Authentication: JWT (access token)
- Roles: `User` and `Admin`

## Main Features

- Signup and login
- Store multiple users in SQL Server
- Admin dashboard to:
  - View all users
  - Edit users
  - Delete users
- Authorization rules:
  - Only admins can manage users
  - Admin users cannot be deleted
  - Existing admin role cannot be changed to user

## Project Structure

- `Frontend/` React app
- `Backend/` .NET Web API (clean architecture style layers)

## Quick Start

1. Run backend:

```bash
cd Backend
dotnet restore
dotnet run --project src/UserManagement.Api --launch-profile https
```

2. Run frontend:

```bash
cd Frontend
npm install
npm run dev
```

3. Open:

- Frontend: `http://localhost:5173`
- Backend: `https://localhost:7227`

For detailed setup, see:

- `Backend/README.md`
- `Frontend/README.md`
