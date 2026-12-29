using Pokepay.Api.Dtos.Expenses;
using Pokepay.Api.Models;

public static class ExpenseMappers
{
    public static ExpenseResponse ToResponse(this Expense expense) => new(
        // TODO Easy to mix up the order?
        expense.ExpenseId.ToString(),
        expense.BudgetId.ToString(),
        expense.Name,
        expense.Amount,
        expense.ClerkIdPayer,
        expense.Shares,
        expense.IsPayment,
        expense.IsPersonal,
        expense.PaidOn,
        expense.CreatedAt,
        expense.UpdatedAt
    );



}
