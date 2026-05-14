namespace UserManagement.Application.Contracts.Auth;

public sealed record SignupRequestDto(
    string FullName,
    string Email,
    string Password);
