namespace UserManagement.Application.Contracts.Auth;

public sealed record LoginRequestDto(
    string Email,
    string Password);
