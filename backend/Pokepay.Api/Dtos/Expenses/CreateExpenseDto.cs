using Pokepay.Api.Models;

namespace Pokepay.Api.Dtos.Expenses;


public record CreateExpenseDto(
    string Name,
    string ClerkIdPayer,
    decimal Amount,
    List<ExpenseShare> ExpenseShares,
    DateTime? PaidOn
);
