using Pokepay.Api.Dtos.Expenses;
using Pokepay.Api.Models;

namespace Pokepay.Api.Mappers;

public static class ExpenseMappers
{
    public static ExpenseResponse ToResponse(Expense expense) => new(expense.ExpenseId,
        expense.BudgetId,
        expense.Name,
        expense.Amount,
        expense.ClerkIdPayer,
        expense.IsPayment,
        expense.IsPersonal,
        expense.PaidOn,
        expense.CreatedAt,
        expense.UpdatedAt,
        expense.Shares.Select(s => new ExpenseShareResponse(s.ClerkId, s.PaidAmount, s.OwedAmount)).ToList());
}
