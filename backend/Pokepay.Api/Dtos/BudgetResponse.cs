namespace Pokepay.Api.Dtos;

public record BudgetResponse(string BudgetId, string Name, string? Description, decimal? PlannedAmount);