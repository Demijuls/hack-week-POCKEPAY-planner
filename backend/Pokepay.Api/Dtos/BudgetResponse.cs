using Pokepay.Api.Models;

namespace Pokepay.Api.Dtos;

public record BudgetResponse(string Id, string Name, string? Description, decimal PlannedAmount);
