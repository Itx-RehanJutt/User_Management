using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using UserManagement.Application.Abstractions;
using UserManagement.Domain.Entities;
using UserManagement.Domain.Enums;

namespace UserManagement.Infrastructure.Persistence;

public sealed class DatabaseInitializer
{
    private readonly UserManagementDbContext _dbContext;
    private readonly IPasswordHasher _passwordHasher;
    private readonly IOptions<PersistenceOptions> _persistenceOptions;

    public DatabaseInitializer(
        UserManagementDbContext dbContext,
        IPasswordHasher passwordHasher,
        IOptions<PersistenceOptions> persistenceOptions)
    {
        _dbContext = dbContext;
        _passwordHasher = passwordHasher;
        _persistenceOptions = persistenceOptions;
    }

    public async Task InitializeAsync(CancellationToken cancellationToken = default)
    {
        if (_persistenceOptions.Value.ApplyMigrationsOnStartup)
        {
            await _dbContext.Database.MigrateAsync(cancellationToken);
        }

        if (!_persistenceOptions.Value.SeedDefaultUsers)
        {
            return;
        }

        if (await _dbContext.Users.AnyAsync(cancellationToken))
        {
            return;
        }

        var admin = User.Create(
            fullName: "System Admin",
            email: "admin@gmail.com",
            passwordHash: _passwordHasher.Hash("Admin@123"),
            role: UserRole.Admin);

        var user = User.Create(
            fullName: "Demo User",
            email: "user@gmail.com",
            passwordHash: _passwordHasher.Hash("User@123"),
            role: UserRole.User);

        await _dbContext.Users.AddRangeAsync([admin, user], cancellationToken);
        await _dbContext.SaveChangesAsync(cancellationToken);
    }
}
