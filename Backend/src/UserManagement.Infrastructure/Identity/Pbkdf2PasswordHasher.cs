using System.Security.Cryptography;
using UserManagement.Application.Abstractions;

namespace UserManagement.Infrastructure.Identity;

public sealed class Pbkdf2PasswordHasher : IPasswordHasher
{
    private const int SaltSize = 16;
    private const int KeySize = 32;
    private const int Iterations = 100_000;

    public string Hash(string password)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(password);

        var salt = RandomNumberGenerator.GetBytes(SaltSize);
        var hash = Rfc2898DeriveBytes.Pbkdf2(password, salt, Iterations, HashAlgorithmName.SHA256, KeySize);

        return string.Join('.', Iterations, Convert.ToBase64String(salt), Convert.ToBase64String(hash));
    }

    public bool Verify(string password, string passwordHash)
    {
        if (string.IsNullOrWhiteSpace(password) || string.IsNullOrWhiteSpace(passwordHash))
        {
            return false;
        }

        var hashParts = passwordHash.Split('.', StringSplitOptions.RemoveEmptyEntries);
        if (hashParts.Length != 3)
        {
            return false;
        }

        if (!int.TryParse(hashParts[0], out var iterations) || iterations <= 0)
        {
            return false;
        }

        var salt = Convert.FromBase64String(hashParts[1]);
        var expectedHash = Convert.FromBase64String(hashParts[2]);
        var actualHash = Rfc2898DeriveBytes.Pbkdf2(password, salt, iterations, HashAlgorithmName.SHA256, expectedHash.Length);

        return CryptographicOperations.FixedTimeEquals(actualHash, expectedHash);
    }
}
