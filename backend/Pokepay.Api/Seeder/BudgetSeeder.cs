using System;
using Pokepay.Api.Context;
using Pokepay.Api.Models;

namespace Pokepay.Api.Seeder;

public static class BudgetSeeder
{
  public static void AddBudget(BudgetContext db)
  {
    db.Database.EnsureCreated();

    if (db.Budgets.Any()) return;

    db.Budgets.AddRange(new Budget
    {
      BudgetId = new Guid(),
      Name = "test",
      OwnerId = "hola"
    });

    db.SaveChanges();
  }
}
