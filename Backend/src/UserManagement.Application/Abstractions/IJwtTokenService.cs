using UserManagement.Domain.Entities;

namespace UserManagement.Application.Abstractions;

public interface IJwtTokenService
{
    string GenerateToken(User user);
}
