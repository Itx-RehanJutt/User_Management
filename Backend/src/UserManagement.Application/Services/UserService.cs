using Microsoft.AspNetCore.Http;
using UserManagement.Application.Abstractions;
using UserManagement.Application.Common;
using UserManagement.Application.Contracts.Users;
using UserManagement.Domain.Enums;

namespace UserManagement.Application.Services;

public sealed class UserService : IUserService
{
    private readonly IUserRepository _userRepository;

    public UserService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<IReadOnlyList<UserDto>> GetAllAsync(CancellationToken cancellationToken)
    {
        var users = await _userRepository.GetAllAsync(cancellationToken);
        return users
            .OrderByDescending(user => user.Role)
            .ThenBy(user => user.FullName)
            .Select(UserMapper.ToDto)
            .ToList();
    }

    public async Task<OperationResult<UserDto>> UpdateAsync(Guid userId, UpdateUserRequestDto request, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.FullName))
        {
            return OperationResult<UserDto>.Failure("Full name is required.", StatusCodes.Status400BadRequest);
        }

        if (!Enum.TryParse<UserRole>(request.Role, ignoreCase: true, out var parsedRole))
        {
            return OperationResult<UserDto>.Failure("Invalid role. Use 'Admin' or 'User'.", StatusCodes.Status400BadRequest);
        }

        var user = await _userRepository.GetByIdAsync(userId, cancellationToken);
        if (user is null)
        {
            return OperationResult<UserDto>.Failure("User not found.", StatusCodes.Status404NotFound);
        }

        if (user.Role == UserRole.Admin && parsedRole != UserRole.Admin)
        {
            return OperationResult<UserDto>.Failure("Admin role cannot be changed.", StatusCodes.Status400BadRequest);
        }

        user.UpdateProfile(request.FullName, parsedRole);

        if (request.IsActive)
        {
            user.Activate();
        }
        else
        {
            user.Deactivate();
        }

        await _userRepository.UpdateAsync(user, cancellationToken);

        return OperationResult<UserDto>.Success(UserMapper.ToDto(user));
    }

    public async Task<OperationResult<bool>> DeleteAsync(Guid userId, CancellationToken cancellationToken)
    {
        var user = await _userRepository.GetByIdAsync(userId, cancellationToken);
        if (user is null)
        {
            return OperationResult<bool>.Failure("User not found.", StatusCodes.Status404NotFound);
        }

        if (user.Role == UserRole.Admin)
        {
            return OperationResult<bool>.Failure("Admin users cannot be deleted.", StatusCodes.Status400BadRequest);
        }

        await _userRepository.DeleteAsync(user, cancellationToken);
        return OperationResult<bool>.Success(true);
    }
}
