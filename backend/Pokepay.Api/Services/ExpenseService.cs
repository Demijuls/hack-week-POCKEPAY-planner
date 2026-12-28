using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Common;
using Pokepay.Api.Context;
using Pokepay.Api.Dtos;
using Pokepay.Api.Dtos.Expenses;
using Pokepay.Api.Models;

public class ExpenseService(AppDBContext db) : IExpenseService
{

    public async Task<ServiceResult<IEnumerable<ExpenseResponse>>> GetAllExpensesOfBudget(string userId, string budgetId)
    {
        // TODO Not checked yet!

        Budget? budget = await db.Budgets
            .Include(b => b.Expenses)
            .Include(b => b.Members)
            .Where(b => b.Members
                .Select(m => m.UserId)
                .Contains(userId)
            )
            .FirstOrDefaultAsync(b => b.BudgetId.ToString() == budgetId);

        if (budget == null)
        {
            return ServiceResult<IEnumerable<ExpenseResponse>>.NotFound($"Budget with id '{budgetId}' was not found.");
        }

        var expenses = budget.Expenses.Select(ExpenseMappers.ToResponse);
        return ServiceResult<IEnumerable<ExpenseResponse>>.Ok(expenses);
    }

    public Task<ServiceResult<ExpenseResponse>> GetOneExpenseOfBudget(string userId, string budgetId, string expenseId)
    {
        throw new NotImplementedException();
    }
    public async Task<ServiceResult<ExpenseResponse>> CreateExpense(string userId, string budgetId, CreateExpenseDto expense)
    {
        // TODO Not tested
        // TODO User validation

        var budget = await db.Budgets.FirstOrDefaultAsync(b => b.BudgetId.ToString() == budgetId);

        if (budget == null)
        {
            return ServiceResult<ExpenseResponse>.NotFound("Budget not found");
        }

        var newExpense = new Expense
        {
            Name = expense.name,
            Amount = expense.amount,
            BudgetId = new Guid(budgetId), // TODO Guid and strings...
            Budget = budget,
            ExpenseId = new Guid(),
        };

        db.Expenses.Add(newExpense);

        await db.SaveChangesAsync();
        await db.Entry(newExpense).Reference(e => e.Budget).LoadAsync();

        var response = ExpenseMappers.ToResponse(newExpense);

        return ServiceResult<ExpenseResponse>.Ok(response);
    }

    public Task<ServiceResult<ExpenseResponse>> UpdateExpense(string userId, string budgetId, string expenseId, UpdateExpenseDto expenseDto)
    {
        throw new NotImplementedException();
    }

    public async Task<ServiceResult<bool>> DeleteExpense(string userId, string budgetId, string expenseId)
    {
        // TODO Guid and string...
        var expense = await db.Expenses.FirstOrDefaultAsync(e => e.ExpenseId.ToString() == expenseId);

        if (expense == null || expense.BudgetId.ToString() != budgetId)
        {
            return ServiceResult<bool>.NotFound("Expense not found");
        }

        // TODO User validation
        if (!expense.Budget.Members.Select(m => m.UserId.ToString()).Contains(userId))
        {
            ServiceResult<bool>.Unauthorized("You don't have permission to edit this budget or expense");
        }

        await db.Expenses
            .Where(e => e.ExpenseId.ToString() == expenseId)
            .ExecuteDeleteAsync();

        return ServiceResult<bool>.Ok(true);

    }
}
