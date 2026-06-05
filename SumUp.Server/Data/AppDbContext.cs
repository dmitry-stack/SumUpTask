using Microsoft.EntityFrameworkCore;
using PlacesApp.Models;

namespace PlacesApp.Data;

public class AppDbContext : DbContext
{
    public DbSet<PlaceEntity> Places => Set<PlaceEntity>();

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        => optionsBuilder.UseSqlite("Data Source=places.db");
}