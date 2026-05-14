using System.Security.Cryptography;
using System.Text;
using Microsoft.Extensions.Options;
using UserManagement.Application.Abstractions;
using UserManagement.Infrastructure.Auth;

namespace UserManagement.Infrastructure.Identity;

public sealed class RefreshTokenFactory : IRefreshTokenFactory
{
    private readonly JwtOptions _jwtOptions;

    public RefreshTokenFactory(IOptions<JwtOptions> jwtOptions)
    {
        _jwtOptions = jwtOptions.Value;
    }

    public GeneratedRefreshToken Generate(DateTimeOffset issuedAtUtc)
    {
        var tokenBytes = RandomNumberGenerator.GetBytes(64);
        var token = Convert.ToBase64String(tokenBytes);

        var tokenHash = ComputeHash(token);
        var expiresAtUtc = issuedAtUtc.AddDays(_jwtOptions.RefreshTokenExpiryDays);

        return new GeneratedRefreshToken(token, tokenHash, expiresAtUtc);
    }

    public string ComputeHash(string token)
    {
        var keyBytes = Encoding.UTF8.GetBytes(_jwtOptions.Key);
        var tokenBytes = Encoding.UTF8.GetBytes(token);

        using var hmac = new HMACSHA256(keyBytes);
        var hashBytes = hmac.ComputeHash(tokenBytes);

        return Convert.ToHexString(hashBytes);
    }
}
