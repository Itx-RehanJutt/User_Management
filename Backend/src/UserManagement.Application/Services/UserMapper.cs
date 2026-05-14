using UserManagement.Application.Contracts.Users;
using UserManagement.Domain.Entities;

namespace UserManagement.Application.Services;

internal static class UserMapper
{
    public static UserDto ToDto(User user)
    {
        return new UserDto(
            Id: user.Id,
            FullName: user.FullName,
            Email: user.Email,
            Role: user.Role.ToString(),
            IsActive: user.IsActive,
            CreatedAt: user.CreatedAtUtc);
    }
}
