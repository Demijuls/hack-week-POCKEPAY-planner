using System;
using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Context;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public class BudgetService(BudgetContext db) : IBudgetService
{

  public Task<List<Budget>> GetAllAsync(string userId)
  {
    return db.Budgets.AsNoTracking().ToListAsync();
  }

}
