using System;
using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Dtos;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public interface IBudgetService
{
  Task<List<BudgetResponse>> GetAllAsync(string clerkId);

  Task<BudgetResponse?> GetOneById(string clerkId, Guid budgetId);

  Task<BudgetResponse> CreateBudget(string clerkId, CreateBudgetRequest request);
  Task<BudgetResponse?> UpdateBudget(Guid budgetId, UpdateBudgetRequest request, string ownerId);
  Task<bool> DeleteBudget(Guid budgetId, string ownerId);
}
