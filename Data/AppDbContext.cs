using Microsoft.EntityFrameworkCore;
using UserManagement.Models;

namespace UserManagement.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("users");
            entity.HasKey(u => u.Id);
            entity.Property(u => u.Id).HasColumnName("id").UseIdentityColumn();
            entity.Property(u => u.Name).HasColumnName("name").IsRequired().HasMaxLength(100);
            entity.Property(u => u.Email).HasColumnName("email").IsRequired().HasMaxLength(150);
            entity.Property(u => u.Role).HasColumnName("role").HasMaxLength(50);
            entity.Property(u => u.CreatedAt).HasColumnName("created_at");
        });

        modelBuilder.Entity<User>().HasData(
            new User { Id = 1, Name = "Alice Johnson", Email = "alice@example.com", Role = "Admin", CreatedAt = DateTime.UtcNow },
            new User { Id = 2, Name = "Bob Smith", Email = "bob@example.com", Role = "Editor", CreatedAt = DateTime.UtcNow },
            new User { Id = 3, Name = "Carol White", Email = "carol@example.com", Role = "Viewer", CreatedAt = DateTime.UtcNow }
        );
    }
}