using System;
using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Models;

namespace Pokepay.Api.Context;

public class AppDBContext(DbContextOptions<AppDBContext> options) : DbContext(options)
{
  public DbSet<Budget> Budgets => Set<Budget>();
  public DbSet<Expense> Expenses => Set<Expense>();
  public DbSet<User> Users => Set<User>();

  protected override void OnModelCreating(ModelBuilder modelBuilder)
  {
    modelBuilder.Entity<Budget>(budget =>
    {
      budget.ToTable("Budgets");
      budget.HasKey(b => b.BudgetId);
      budget.HasIndex(b => b.OwnerId);
      budget.Property(b => b.Name).IsRequired().HasMaxLength(200);
      budget.Property(b => b.Description).HasMaxLength(500);
      budget.Property(b => b.PlannedAmount).HasPrecision(18, 2);
      budget.Property(b => b.Currency).HasMaxLength(3);

      budget.HasOne(b => b.Owner).WithMany().HasForeignKey(b => b.OwnerId).HasPrincipalKey(u => u.ClerkId).OnDelete(DeleteBehavior.Restrict);
      budget.HasMany(b => b.Expenses).WithOne(e => e.Budget).HasForeignKey(e => e.BudgetId);
      budget.HasMany(b => b.Members).WithOne(m => m.Budget).HasForeignKey(m => m.BudgetId);
    }
    );

    modelBuilder.Entity<User>(user =>
    {
      user.ToTable("Users");
      user.HasAlternateKey(u => u.ClerkId);
      user.Property(u => u.ClerkId).HasMaxLength(200);
    });

    modelBuilder.Entity<Expense>(expense =>
    {
      // TODO Properties??

      expense.ToTable("Expenses");

      // TODO On delete cascade might be too harsh
      expense.HasOne(e => e.Budget)
        .WithMany(b => b.Expenses)
        .HasForeignKey(e => e.BudgetId)
        .IsRequired()
        .OnDelete(DeleteBehavior.Cascade);
    });

    modelBuilder.Entity<ExpenseShare>(expShare =>
    {
      // TODO Properties??

      expShare.ToTable("ExpenseShares");

      expShare.HasOne(e => e.Expense)
        .WithMany(e => e.Shares)
        .HasForeignKey(e => e.ExpenseId)
        .IsRequired();

      expShare.HasOne(e => e.User)
        .WithMany(u => u.Shares)
        .HasForeignKey(e => e.ClerkId)
        .IsRequired();
    });
  }
}
