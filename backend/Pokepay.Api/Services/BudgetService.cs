using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Context;
using Pokepay.Api.Dtos;
using Pokepay.Api.Mappers;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public class BudgetService(BudgetContext db) : IBudgetService
{

  public async Task<List<BudgetResponse>> GetAllAsync(string clerkId)
  {
    // TODO Not using clerkId yet
    var budgets = await db.Budgets.AsNoTracking().ToListAsync();
    return budgets.Select(b => b.ToResponse()).ToList();
  }

  public async Task<BudgetResponse?> GetOneById(string clerkId, Guid budgetId)
  {
    // TODO clerkId
    var budget = await db.Budgets.FirstOrDefaultAsync(b => b.BudgetId == budgetId);

    return budget?.ToResponse();
  }

  public async Task<BudgetResponse> CreateBudget(string clerkId, CreateBudgetRequest request)
  {
    var newBudget = new Budget
    {
      BudgetId = Guid.NewGuid(),
      Name = request.Name,
      Description = request.Description,
      PlannedAmount = request.PlannedAmount,
      OwnerId = clerkId,
      Members = [],
    };

    db.Budgets.Add(newBudget);
    await db.SaveChangesAsync();

    return newBudget.ToResponse();
  }
}
