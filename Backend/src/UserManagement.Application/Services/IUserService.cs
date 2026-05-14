using UserManagement.Application.Common;
using UserManagement.Application.Contracts.Users;

namespace UserManagement.Application.Services;

public interface IUserService
{
    Task<IReadOnlyList<UserDto>> GetAllAsync(CancellationToken cancellationToken);
    Task<OperationResult<UserDto>> UpdateAsync(Guid userId, UpdateUserRequestDto request, CancellationToken cancellationToken);
    Task<OperationResult<bool>> DeleteAsync(Guid userId, CancellationToken cancellationToken);
}
