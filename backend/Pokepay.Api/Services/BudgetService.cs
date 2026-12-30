using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Common;
using Pokepay.Api.Context;
using Pokepay.Api.Dtos;
using Pokepay.Api.Mappers;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public class BudgetService(AppDBContext db) : IBudgetService
{

  public async Task<ServiceResult<List<BudgetResponse>>> GetAllAsync(string clerkId)
  {
    // DONE Not using clerkId yet
    var budgets = await db.Budgets.AsNoTracking().Include(b => b.Members).Include(b => b.Expenses).Where(b => b.Members.Any(m => m.ClerkId == clerkId)).ToListAsync();
    var listOfBudgets = budgets.Select(b => b.ToResponse()).ToList();

    return ServiceResult<List<BudgetResponse>>.Ok(listOfBudgets);
  }

  public async Task<ServiceResult<BudgetResponse?>> GetOneById(string clerkId, Guid budgetId)
  {
    // DONE clerkId
    var budget = await db.Budgets.AsNoTracking().Include(b => b.Members).Include(b => b.Expenses).FirstOrDefaultAsync(b => b.BudgetId == budgetId && b.Members.Any(m => m.ClerkId == clerkId));

    if (budget is null) return ServiceResult<BudgetResponse?>.NotFound("Budget not found");
    return ServiceResult<BudgetResponse?>.Ok(budget?.ToResponse());
  }

  public async Task<ServiceResult<BudgetResponse>> CreateBudget(string clerkId, CreateBudgetRequest request)
  {
    // TODO Copied to BudgetService, duplicated code and messy solution
    if (!await db.Users.AnyAsync(u => u.ClerkId == clerkId))
    {
      db.Users.Add(new User { ClerkId = clerkId });
    }
    var newBudget = new Budget
    {
      BudgetId = Guid.NewGuid(),
      Name = request.Name,
      Description = request.Description,
      PlannedAmount = request.PlannedAmount,
      Currency = request.Currency ?? "EUR",
      OwnerId = clerkId,
      Members = [new Member { ClerkId = clerkId }],
    };

    db.Budgets.Add(newBudget);
    await db.SaveChangesAsync();

    return ServiceResult<BudgetResponse>.Ok(newBudget.ToResponse());
  }

  public async Task<ServiceResult<BudgetResponse?>> UpdateBudget(string clerkId, Guid budgetId, UpdateBudgetRequest request)
  {
    if (string.IsNullOrWhiteSpace(request.Name))
      return ServiceResult<BudgetResponse?>.BadRequest("Name is required");

    if (request.PlannedAmount is < 0)
      return ServiceResult<BudgetResponse?>.BadRequest("Planned amount can't be negative");

    var budget = await db.Budgets.Include(b => b.Members).Include(b => b.Expenses).FirstOrDefaultAsync(b => b.BudgetId == budgetId && b.Members.Any(m => m.ClerkId == clerkId));

    if (budget == null) return ServiceResult<BudgetResponse?>.NotFound("Budget not found");

    budget.Name = request.Name.Trim();
    budget.Description = string.IsNullOrWhiteSpace(request.Description) ? null : request.Description.Trim();
    budget.PlannedAmount = request.PlannedAmount;
    budget.UpdatedAt = DateTimeOffset.UtcNow;

    // if (!string.IsNullOrWhiteSpace(request.Name))
    // {
    //   budget.Name = request.Name;
    // }
    // if (!string.IsNullOrWhiteSpace(request.Description))
    // { budget.Description = request.Description; }
    // if (request.PlannedAmount is { } amount && !decimal.IsNegative(amount)) { budget.PlannedAmount = amount; }


    await db.SaveChangesAsync();

    return ServiceResult<BudgetResponse?>.Ok(budget.ToResponse());
  }

  public async Task<ServiceResult<bool>> DeleteBudget(string clerkId, Guid budgetId)
  {
    var budget = await db.Budgets.FirstOrDefaultAsync(b => b.BudgetId == budgetId && b.OwnerId == clerkId);
    if (budget == null) return ServiceResult<bool>.NotFound("Budget not found, could not delete"); //DONE check proper return

    db.Budgets.Remove(budget);
    await db.SaveChangesAsync();

    return ServiceResult<bool>.NoContent();
  }

}
