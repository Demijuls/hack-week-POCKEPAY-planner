using Pokepay.Api.Models;

namespace Pokepay.Api.Dtos.Expenses;

// TODO Make more complete
public record ExpenseResponse
(
    string ExpenseId,
    string BudgetId,
    string Name,
    decimal Amount,
    string ClerkIdPayer,
    List<ExpenseShare> Shares,
    bool IsPayment,
    bool IsPersonal,
    DateTime PaidOn,
    DateTimeOffset CreatedAt,
    DateTimeOffset? UpdatedAt
 );
