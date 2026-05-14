# Backend (UserManagement)

This backend uses EF Core + SQL Server persistence and JWT authentication.

- `src/UserManagement.Api`: controllers, auth middleware, startup.
- `src/UserManagement.Application`: use-case services and DTO contracts.
- `src/UserManagement.Domain`: entities and enums.
- `src/UserManagement.Infrastructure`: EF Core DbContext, repositories, migrations, identity services.

## Important Files

- `Program.cs` location: `src/UserManagement.Api/Program.cs`

## About `.slnx`

- `.slnx` is the newer .NET solution file format.
- It works like `.sln` to group projects and run build/restore from one entry point.
- It is ignored in root `.gitignore` with `Backend/*.slnx`.

## API Endpoints

- `POST /api/v1/auth/login`
- `POST /api/v1/auth/signup`
- `GET /api/v1/users` (Admin)
- `PUT /api/v1/users/{id}` (Admin)
- `DELETE /api/v1/users/{id}` (Admin)

## Business Rules

- New signup users are created with `User` role.
- Admin-only access for user management endpoints.
- Admin users cannot be deleted.
- Existing admin role cannot be changed to `User`.

`/login` and `/signup` response shape:

```json
{
  "token": "<jwt>",
  "user": {
    "id": "<guid>",
    "fullName": "System Admin",
    "email": "admin@gmail.com",
    "role": "Admin",
    "isActive": true,
    "createdAt": "2026-05-13T00:00:00+00:00"
  }
}
```

## Database Update

```bash
dotnet ef database update --project src/UserManagement.Infrastructure --startup-project src/UserManagement.Api
```

## Seeded Users (Development)

If database is empty and seeding is enabled:

- Admin: `admin@gmail.com` / `Admin@123`
- User: `user@gmail.com` / `User@123`

## Run

```bash
dotnet restore
dotnet run --project src/UserManagement.Api --launch-profile https
```

API URLs (launch profile):

- `https://localhost:7227`
- `http://localhost:5192`

Health endpoint: `GET /health`
