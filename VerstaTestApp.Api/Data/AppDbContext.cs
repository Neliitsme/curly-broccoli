using Microsoft.EntityFrameworkCore;
using VerstaTestApp.Api.Models;

namespace VerstaTestApp.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Order> Orders => Set<Order>();
}
