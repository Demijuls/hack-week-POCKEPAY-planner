using System;
using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Dtos;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public interface IBudgetService
{
  Task<List<BudgetResponse>> GetAllAsync(string userId);

  Task<BudgetResponse> GetOneById(string budgetId);

  Task<BudgetResponse> CreateBudget(string userId, CreateBudgetRequest request);
  Task<BudgetResponse?> UpdateBudget(string budgetId, UpdateBudgetRequest request, string ownerId);
}
