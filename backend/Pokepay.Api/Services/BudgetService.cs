using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Context;
using Pokepay.Api.Dtos;
using Pokepay.Api.Mappers;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public class BudgetService(BudgetContext db) : IBudgetService
{

  public async Task<List<BudgetResponse>> GetAllAsync(string userId)
  {
    var budgets = await db.Budgets.AsNoTracking().ToListAsync();
    return budgets.Select(b => b.ToResponse()).ToList();
  }

  public async Task<BudgetResponse?> GetOneById(string budgetId)
  {
    var budget = await db.Budgets.FindAsync(budgetId);

    return budget.ToResponse();
  }

  public async Task<BudgetResponse> CreateBudget(string userId, CreateBudgetRequest request)
  {
    var newBudget = new Budget
    {
      BudgetId = Guid.NewGuid().ToString(),
      Name = request.Name,
      Description = request.Description,
      PlannedAmount = request.PlannedAmount,
      OwnerId = userId,
    };

    db.Budgets.Add(newBudget);
    await db.SaveChangesAsync();

    return newBudget.ToResponse();
  }

  public async Task<bool> DeleteBudget(string budgetId, string ownerId)
  {
    var budget = await db.Budgets.FirstOrDefaultAsync(b => b.BudgetId == budgetId && b.OwnerId == ownerId);
    if (budget == null) return false; //TODO check proper return

    db.Budgets.Remove(budget);
    await db.SaveChangesAsync();

    return true;
  }

}
