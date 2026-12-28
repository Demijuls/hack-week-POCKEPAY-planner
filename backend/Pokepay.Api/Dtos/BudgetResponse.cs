using Pokepay.Api.Models;

namespace Pokepay.Api.Dtos;


//TODO update response with summary number: spent alreaady vs. planned to show it on FE
public record BudgetResponse(Guid BudgetId, string Name, string? Description, decimal? PlannedAmount, string? Currency, IReadOnlyList<MemberResponse>? Members, decimal SpentAmount);