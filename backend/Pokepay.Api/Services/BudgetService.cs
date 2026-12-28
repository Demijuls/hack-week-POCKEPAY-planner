using Microsoft.AspNetCore.Http.HttpResults;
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

  public async Task<BudgetResponse?> UpdateBudget(Guid budgetId, UpdateBudgetRequest request, string ownerId)
  {
    var budget = await db.Budgets.FirstOrDefaultAsync(b => b.BudgetId == budgetId && b.OwnerId == ownerId);

    if (budget == null) return null;

    if (!string.IsNullOrWhiteSpace(request.Name))
    {
      budget.Name = request.Name;
    }
    if (!string.IsNullOrWhiteSpace(request.Description))
    { budget.Description = request.Description; }
    if (request.PlannedAmount is { } amount && !decimal.IsNegative(amount)) { budget.PlannedAmount = amount; }

    await db.SaveChangesAsync();

    return budget.ToResponse();
  }

  public async Task<bool> DeleteBudget(Guid budgetId, string ownerId)
  {
    var budget = await db.Budgets.FirstOrDefaultAsync(b => b.BudgetId == budgetId && b.OwnerId == ownerId);
    if (budget == null) return false; //TODO check proper return

    db.Budgets.Remove(budget);
    await db.SaveChangesAsync();

    return true;
  }

}
