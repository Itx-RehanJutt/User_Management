using Microsoft.AspNetCore.Mvc;
using UserManagement.Api.Contracts;
using UserManagement.Api.Contracts.Auth;
using UserManagement.Api.Extensions;
using UserManagement.Api.Mappings;
using UserManagement.Application.Services;

namespace UserManagement.Api.Controllers;

[ApiController]
[Route("api/v1/auth")]
public sealed class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("login")]
    [ProducesResponseType<AuthResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ErrorResponse>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ErrorResponse>(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType<ErrorResponse>(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<AuthResponse>> Login([FromBody] LoginRequest request, CancellationToken cancellationToken)
    {
        var result = await _authService.LoginAsync(ContractMapper.ToDto(request), cancellationToken);

        if (!result.IsSuccess || result.Value is null)
        {
            return this.ToErrorResult(result);
        }

        return Ok(ContractMapper.ToResponse(result.Value));
    }

    [HttpPost("signup")]
    [ProducesResponseType<AuthResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ErrorResponse>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType<ErrorResponse>(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<AuthResponse>> Signup([FromBody] SignupRequest request, CancellationToken cancellationToken)
    {
        var result = await _authService.SignupAsync(ContractMapper.ToDto(request), cancellationToken);

        if (!result.IsSuccess || result.Value is null)
        {
            return this.ToErrorResult(result);
        }

        return Ok(ContractMapper.ToResponse(result.Value));
    }
}
