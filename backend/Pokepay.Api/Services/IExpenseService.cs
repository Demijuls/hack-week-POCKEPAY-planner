using Pokepay.Api.Common;
using Pokepay.Api.Dtos;
using Pokepay.Api.Dtos.Expenses;

namespace Pokepay.Api.Services;

public interface IExpenseService
{
    Task<ServiceResult<IEnumerable<ExpenseResponse>>> GetAllExpensesOfBudget(string clerkId, Guid budgetId);
    Task<ServiceResult<ExpenseResponse>> GetOneExpenseOfBudget(string clerkId, Guid budgetId, Guid expenseId);
    Task<ServiceResult<ExpenseResponse>> CreateExpense(string clerkId, Guid budgetId, CreateExpenseDto expense);
    Task<ServiceResult<ExpenseResponse>> UpdateExpense(string clerkId, Guid budgetId, Guid expenseId, CreateExpenseDto dto);
    Task<ServiceResult<bool>> DeleteExpense(string clerkId, Guid budgetId, Guid expenseId);
}


