using UserManagement.Application.Contracts.Users;

namespace UserManagement.Application.Contracts.Auth;

public sealed record AuthTokensDto(
    string Token,
    string RefreshToken,
    DateTimeOffset RefreshTokenExpiresAt,
    UserDto User);
