using System;
using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Common;
using Pokepay.Api.Dtos;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public interface IBudgetService
{
  Task<ServiceResult<List<BudgetResponse>>> GetAllAsync(string clerkId);
  Task<ServiceResult<BudgetResponse?>> GetOneById(string clerkId, Guid budgetId);
  Task<ServiceResult<BudgetResponse>> CreateBudget(string clerkId, CreateBudgetRequest request);
  Task<ServiceResult<BudgetResponse?>> UpdateBudget(string clerkId, Guid budgetId, UpdateBudgetRequest request);
  Task<ServiceResult<bool>> DeleteBudget(string clerkId, Guid budgetId);
}
