using Pokepay.Api.Models;

namespace Pokepay.Api.Dtos.Expenses;

// TODO Make more complete
public record ExpenseResponse
(
    Guid ExpenseId,
    Guid BudgetId,
    string Name,
    decimal Amount,
    string ClerkIdPayer,
    bool IsPayment,
    bool IsPersonal,
    DateTime PaidOn,
    DateTimeOffset CreatedAt,
    DateTimeOffset? UpdatedAt,
    List<ExpenseShareResponse> Shares
 );
