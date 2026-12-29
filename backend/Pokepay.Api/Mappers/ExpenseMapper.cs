using Pokepay.Api.Dtos.Expenses;
using Pokepay.Api.Models;

public static class ExpenseMappers
{
    // TODO Make more complete
    public static ExpenseResponse ToResponse(this Expense expense) => new(expense.ExpenseId.ToString());
}
