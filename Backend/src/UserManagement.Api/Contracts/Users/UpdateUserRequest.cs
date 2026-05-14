namespace UserManagement.Api.Contracts.Users;

public sealed record UpdateUserRequest(
    string FullName,
    string Role,
    bool IsActive);
