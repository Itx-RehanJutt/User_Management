namespace UserManagement.Application.Abstractions;

public sealed record GeneratedRefreshToken(
    string Token,
    string TokenHash,
    DateTimeOffset ExpiresAtUtc);

public interface IRefreshTokenFactory
{
    GeneratedRefreshToken Generate(DateTimeOffset issuedAtUtc);
    string ComputeHash(string token);
}
