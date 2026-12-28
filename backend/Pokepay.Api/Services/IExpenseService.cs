using Pokepay.Api.Common;
using Pokepay.Api.Dtos;
using Pokepay.Api.Dtos.Expenses;

public interface IExpenseService
{
    Task<ServiceResult<IEnumerable<ExpenseResponse>>> GetAllExpensesOfBudget(string userId, string budgetId);
    Task<ServiceResult<ExpenseResponse>> GetOneExpenseOfBudget(string userId, string budgetId, string expenseId);
    Task<ServiceResult<ExpenseResponse>> CreateExpense(string userId, string budgetId, CreateExpenseDto expense);
    Task<ServiceResult<ExpenseResponse>> UpdateExpense(string userId, string budgetId, string expenseId, UpdateExpenseDto expenseDto);
    Task<ServiceResult<bool>> DeleteExpense(string userId, string budgetId, string expenseId);
}
