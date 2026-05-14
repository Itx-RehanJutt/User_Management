using Microsoft.AspNetCore.Http;
using UserManagement.Application.Abstractions;
using UserManagement.Application.Common;
using UserManagement.Application.Contracts.Auth;
using UserManagement.Domain.Entities;
using UserManagement.Domain.Enums;

namespace UserManagement.Application.Services;

public sealed class AuthService : IAuthService
{
    private readonly IDateTimeProvider _dateTimeProvider;
    private readonly IUserRepository _userRepository;
    private readonly IRefreshTokenRepository _refreshTokenRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly IJwtTokenService _jwtTokenService;
    private readonly IRefreshTokenFactory _refreshTokenFactory;

    public AuthService(
        IDateTimeProvider dateTimeProvider,
        IUserRepository userRepository,
        IRefreshTokenRepository refreshTokenRepository,
        IPasswordHasher passwordHasher,
        IJwtTokenService jwtTokenService,
        IRefreshTokenFactory refreshTokenFactory)
    {
        _dateTimeProvider = dateTimeProvider;
        _userRepository = userRepository;
        _refreshTokenRepository = refreshTokenRepository;
        _passwordHasher = passwordHasher;
        _jwtTokenService = jwtTokenService;
        _refreshTokenFactory = refreshTokenFactory;
    }

    public async Task<OperationResult<AuthTokensDto>> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
        {
            return OperationResult<AuthTokensDto>.Failure("Email and password are required.", StatusCodes.Status400BadRequest);
        }

        var user = await _userRepository.GetByEmailAsync(request.Email.Trim(), cancellationToken);
        if (user is null || !_passwordHasher.Verify(request.Password, user.PasswordHash))
        {
            return OperationResult<AuthTokensDto>.Failure("Invalid email or password.", StatusCodes.Status401Unauthorized);
        }

        if (!user.IsActive)
        {
            return OperationResult<AuthTokensDto>.Failure("This account is inactive. Contact administrator.", StatusCodes.Status403Forbidden);
        }

        var authTokens = await CreateTokensForUserAsync(user, cancellationToken);

        return OperationResult<AuthTokensDto>.Success(authTokens);
    }

    public async Task<OperationResult<AuthTokensDto>> SignupAsync(SignupRequestDto request, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.FullName) || string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
        {
            return OperationResult<AuthTokensDto>.Failure("Full name, email, and password are required.", StatusCodes.Status400BadRequest);
        }

        var normalizedEmail = request.Email.Trim().ToLowerInvariant();
        var existingUser = await _userRepository.GetByEmailAsync(normalizedEmail, cancellationToken);
        if (existingUser is not null)
        {
            return OperationResult<AuthTokensDto>.Failure("Email is already registered.", StatusCodes.Status409Conflict);
        }

        var passwordHash = _passwordHasher.Hash(request.Password);
        var createdUser = User.Create(request.FullName, normalizedEmail, passwordHash, UserRole.User);

        await _userRepository.AddAsync(createdUser, cancellationToken);

        var authTokens = await CreateTokensForUserAsync(createdUser, cancellationToken);

        return OperationResult<AuthTokensDto>.Success(authTokens);
    }

    public async Task<OperationResult<AuthTokensDto>> RefreshAsync(string refreshToken, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(refreshToken))
        {
            return OperationResult<AuthTokensDto>.Failure("Refresh token is required.", StatusCodes.Status401Unauthorized);
        }

        var refreshTokenHash = _refreshTokenFactory.ComputeHash(refreshToken);
        var storedToken = await _refreshTokenRepository.GetByTokenHashAsync(refreshTokenHash, cancellationToken);

        if (storedToken is null)
        {
            return OperationResult<AuthTokensDto>.Failure("Invalid refresh token.", StatusCodes.Status401Unauthorized);
        }

        var now = _dateTimeProvider.UtcNow;
        if (!storedToken.IsActive(now))
        {
            return OperationResult<AuthTokensDto>.Failure("Refresh token is expired or revoked.", StatusCodes.Status401Unauthorized);
        }

        var user = await _userRepository.GetByIdAsync(storedToken.UserId, cancellationToken);
        if (user is null || !user.IsActive)
        {
            return OperationResult<AuthTokensDto>.Failure("User account is unavailable.", StatusCodes.Status401Unauthorized);
        }

        var generatedRefreshToken = _refreshTokenFactory.Generate(now);
        var newToken = RefreshToken.Create(user.Id, generatedRefreshToken.TokenHash, now, generatedRefreshToken.ExpiresAtUtc);

        storedToken.Revoke(now, generatedRefreshToken.TokenHash, "Rotated by refresh endpoint.");

        await _refreshTokenRepository.AddAsync(newToken, cancellationToken);
        await _refreshTokenRepository.SaveChangesAsync(cancellationToken);

        var accessToken = _jwtTokenService.GenerateToken(user);

        var response = new AuthTokensDto(
            Token: accessToken,
            RefreshToken: generatedRefreshToken.Token,
            RefreshTokenExpiresAt: generatedRefreshToken.ExpiresAtUtc,
            User: UserMapper.ToDto(user));

        return OperationResult<AuthTokensDto>.Success(response);
    }

    public async Task LogoutAsync(string refreshToken, CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(refreshToken))
        {
            return;
        }

        var refreshTokenHash = _refreshTokenFactory.ComputeHash(refreshToken);
        var storedToken = await _refreshTokenRepository.GetByTokenHashAsync(refreshTokenHash, cancellationToken);
        if (storedToken is null)
        {
            return;
        }

        storedToken.Revoke(_dateTimeProvider.UtcNow, null, "User logout.");
        await _refreshTokenRepository.SaveChangesAsync(cancellationToken);
    }

    private async Task<AuthTokensDto> CreateTokensForUserAsync(User user, CancellationToken cancellationToken)
    {
        var now = _dateTimeProvider.UtcNow;
        var accessToken = _jwtTokenService.GenerateToken(user);
        var generatedRefreshToken = _refreshTokenFactory.Generate(now);

        var existingTokens = await _refreshTokenRepository.GetActiveByUserIdAsync(user.Id, now, cancellationToken);
        foreach (var token in existingTokens)
        {
            token.Revoke(now, generatedRefreshToken.TokenHash, "Replaced by new login/signup.");
        }

        var persistedToken = RefreshToken.Create(user.Id, generatedRefreshToken.TokenHash, now, generatedRefreshToken.ExpiresAtUtc);
        await _refreshTokenRepository.AddAsync(persistedToken, cancellationToken);
        await _refreshTokenRepository.SaveChangesAsync(cancellationToken);

        return new AuthTokensDto(
            Token: accessToken,
            RefreshToken: generatedRefreshToken.Token,
            RefreshTokenExpiresAt: generatedRefreshToken.ExpiresAtUtc,
            User: UserMapper.ToDto(user));
    }
}
