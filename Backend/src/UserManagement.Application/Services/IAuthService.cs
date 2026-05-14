using UserManagement.Application.Common;
using UserManagement.Application.Contracts.Auth;

namespace UserManagement.Application.Services;

public interface IAuthService
{
    Task<OperationResult<AuthTokensDto>> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken);
    Task<OperationResult<AuthTokensDto>> SignupAsync(SignupRequestDto request, CancellationToken cancellationToken);
    Task<OperationResult<AuthTokensDto>> RefreshAsync(string refreshToken, CancellationToken cancellationToken);
    Task LogoutAsync(string refreshToken, CancellationToken cancellationToken);
}
