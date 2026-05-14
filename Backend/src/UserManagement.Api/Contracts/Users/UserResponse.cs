namespace UserManagement.Api.Contracts.Users;

public sealed record UserResponse(
    Guid Id,
    string FullName,
    string Email,
    string Role,
    bool IsActive,
    DateTimeOffset CreatedAt);
