using UserManagement.Api.Contracts.Auth;
using UserManagement.Api.Contracts.Users;
using UserManagement.Application.Contracts.Auth;
using UserManagement.Application.Contracts.Users;

namespace UserManagement.Api.Mappings;

public static class ContractMapper
{
    public static AuthResponse ToResponse(AuthTokensDto session)
    {
        return new AuthResponse(session.Token, ToResponse(session.User));
    }

    public static UserResponse ToResponse(UserDto user)
    {
        return new UserResponse(
            Id: user.Id,
            FullName: user.FullName,
            Email: user.Email,
            Role: user.Role,
            IsActive: user.IsActive,
            CreatedAt: user.CreatedAt);
    }

    public static LoginRequestDto ToDto(LoginRequest request)
    {
        return new LoginRequestDto(request.Email, request.Password);
    }

    public static SignupRequestDto ToDto(SignupRequest request)
    {
        return new SignupRequestDto(request.FullName, request.Email, request.Password);
    }

    public static UpdateUserRequestDto ToDto(UpdateUserRequest request)
    {
        return new UpdateUserRequestDto(request.FullName, request.Role, request.IsActive);
    }
}
