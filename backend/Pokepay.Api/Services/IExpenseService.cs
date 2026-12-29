using Pokepay.Api.Common;
using Pokepay.Api.Dtos;
using Pokepay.Api.Dtos.Expenses;

public interface IExpenseService
{
    Task<ServiceResult<IEnumerable<ExpenseResponse>>> GetAllExpensesOfBudget(string clerkId, string budgetId);
    Task<ServiceResult<ExpenseResponse>> GetOneExpenseOfBudget(string clerkId, string budgetId, string expenseId);
    Task<ServiceResult<ExpenseResponse>> CreateExpense(string clerkId, string budgetId, CreateExpenseDto expense);
    Task<ServiceResult<ExpenseResponse>> UpdateExpense(string clerkId, string budgetId, string expenseId, UpdateExpenseDto expenseDto);
    Task<ServiceResult<bool>> DeleteExpense(string clerkId, string budgetId, string expenseId);
}
