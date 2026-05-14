using UserManagement.Api.Contracts.Users;

namespace UserManagement.Api.Contracts.Auth;

public sealed record AuthResponse(
    string Token,
    UserResponse User);
