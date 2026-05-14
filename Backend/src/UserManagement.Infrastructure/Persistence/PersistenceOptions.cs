namespace UserManagement.Infrastructure.Persistence;

public sealed class PersistenceOptions
{
    public const string SectionName = "Persistence";

    public bool ApplyMigrationsOnStartup { get; init; } = true;
    public bool SeedDefaultUsers { get; init; } = true;
}
