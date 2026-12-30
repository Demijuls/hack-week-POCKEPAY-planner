using System;
using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Models;

namespace Pokepay.Api.Context;

public class AppDBContext(DbContextOptions<AppDBContext> options) : DbContext(options)
{
  public DbSet<Budget> Budgets => Set<Budget>();
  public DbSet<Expense> Expenses => Set<Expense>();
  public DbSet<User> Users => Set<User>();
  public DbSet<Member> Members => Set<Member>();
  public DbSet<Invitation> Invitations => Set<Invitation>();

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
      user.HasKey(u => u.ClerkId);
      user.Property(u => u.ClerkId).HasMaxLength(200);
    });

    modelBuilder.Entity<Member>(member =>
    {
      member.ToTable("Members");
      member.HasKey(m => new { m.ClerkId, m.BudgetId });

      member.HasOne(m => m.User)
        .WithMany()
        .HasForeignKey(m => m.ClerkId)
        .OnDelete(DeleteBehavior.Restrict);

      member.HasOne(m => m.Budget)
        .WithMany(b => b.Members)
        .HasForeignKey(m => m.BudgetId)
        .OnDelete(DeleteBehavior.Cascade);
    });


    modelBuilder.Entity<Expense>(expense =>
    {
      expense.ToTable("Expenses");
      expense.Property(e => e.Name).IsRequired().HasMaxLength(200);

      // TODO On delete cascade might be too harsh
      expense.HasOne(e => e.Budget)
        .WithMany(b => b.Expenses)
        .HasForeignKey(e => e.BudgetId)
        .IsRequired()
        .OnDelete(DeleteBehavior.Cascade);
      expense.Property(e => e.Amount).HasPrecision(18, 2);
    });

    modelBuilder.Entity<ExpenseShare>(expShare =>
    {
      expShare.ToTable("ExpenseShares");
      expShare.Property(e => e.PaidAmount).HasPrecision(18, 2);
      expShare.Property(e => e.OwedAmount).HasPrecision(18, 2);
      expShare.HasIndex(e => new { e.ExpenseId, e.ClerkId }).IsUnique();

      expShare.HasOne(e => e.Expense)
        .WithMany(e => e.Shares)
        .HasForeignKey(e => e.ExpenseId)
        .IsRequired().OnDelete(DeleteBehavior.Cascade);

      expShare.HasOne(e => e.User)
        .WithMany(u => u.Shares)
        .HasForeignKey(e => e.ClerkId)
        .IsRequired().OnDelete(DeleteBehavior.Restrict);

      expShare.Property(e => e.PaidAmount).HasPrecision(18, 2);
    });

    modelBuilder.Entity<Invitation>(invitation =>
    {
      invitation.ToTable("Invitations");

      invitation.HasOne(i => i.Budget)
        .WithMany(b => b.Invitations)
        .HasForeignKey(b => b.BudgetId)
        .IsRequired()
        .OnDelete(DeleteBehavior.Cascade);

      invitation.HasOne(i => i.InvitedByUser)
        .WithMany()
        .HasForeignKey(i => i.InvitedByClerkId)
        .IsRequired()
        .OnDelete(DeleteBehavior.Cascade);
    });
  }
}
