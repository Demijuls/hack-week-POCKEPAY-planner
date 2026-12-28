using Pokepay.Api.Models;

namespace Pokepay.Api.Dtos;

public record BudgetResponse(Guid BudgetId, string Name, string? Description, decimal? PlannedAmount, string? Currency, IReadOnlyList<MemberResponse>? Members);