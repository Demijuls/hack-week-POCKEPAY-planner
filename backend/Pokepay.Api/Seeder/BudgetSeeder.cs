using System;
using Pokepay.Api.Context;
using Pokepay.Api.Models;

namespace Pokepay.Api.Seeder;

public static class BudgetSeeder
{
  public static void AddBudget(AppDBContext db, string clerkId)
  {
    //db.Database.EnsureCreated();

    if (db.Budgets.Any()) return;

    // db.Budgets.AddRange(new Budget
    // {
    //   BudgetId = new Guid(),
    //   Name = "test",
    //   OwnerId = "hola"
    // });

    db.Users.Add(new User { ClerkId = clerkId });

    var budget = new Budget { Name = "Trip to Madrid", PlannedAmount = 1200, Currency = "EUR", OwnerId = clerkId };
    budget.Members.Add(new Member { ClerkId = clerkId });
    // budget.Expenses.Add(new Expense { Name = "Flights", Amount = 320, Currency = "EUR", PaidOn = new DateOnly(2026, 12, 20) });
    // budget.Expenses.Add(new Expense { Name = "Hotel", Amount = 410, Currency = "EUR", PaidOn = new DateOnly(2026, 12, 22) });

    budget.Expenses.Add(new Expense
    {
      Name = "Flights",
      ClerkIdPayer = clerkId,
      BudgetId = budget.BudgetId,
      Amount = 320,
      PaidOn = new DateTime(2026, 12, 20, 16, 34, 56),
      // Shares = [new ExpenseShare { ClerkId = clerkId, PaidAmount = 320, OwedAmount = 320 }]
    });

    db.Budgets.Add(budget);
    db.SaveChanges();
  }
}
