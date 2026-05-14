namespace UserManagement.Application.Contracts.Users;

public sealed record UpdateUserRequestDto(
    string FullName,
    string Role,
    bool IsActive);
