using System;
using Pokepay.Api.Dtos;
using Pokepay.Api.Models;

namespace Pokepay.Api.Mappers;

public static class BudgetMappers
{
  public static BudgetResponse ToResponse(this Budget budget) => new(
    budget.BudgetId,
    budget.Name,
    budget.Description,
    budget.PlannedAmount,
    budget.Currency,
    budget.Members.ConvertAll(x => MemberMappers.ToResponse(x)),
    budget.Expenses.Where(e => !e.IsPayment).Sum(e => e.Amount)
  );
}