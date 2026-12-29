using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Common;
using Pokepay.Api.Context;
using Pokepay.Api.Dtos;
using Pokepay.Api.Dtos.Expenses;
using Pokepay.Api.Models;

public class ExpenseService(AppDBContext db) : IExpenseService
{

    public async Task<ServiceResult<IEnumerable<ExpenseResponse>>> GetAllExpensesOfBudget(string clerkId, string budgetId)
    {
        // TODO Not checked yet!
        //TODO add check if an expense is only for one user, filter it out
        //TODO add endpoint for all expenses that are only for the loged in user, filter them out, show separately (reachable by "my expenses")

        Budget? budget = await db.Budgets
            .Include(b => b.Expenses)
            //.Include(b => b.Members)
            .Where(b =>
                b.Members
                .Select(m => m.ClerkId)
                .Contains(clerkId)
            )
            .FirstOrDefaultAsync(b => b.BudgetId.ToString() == budgetId);

        if (budget == null)
        {
            return ServiceResult<IEnumerable<ExpenseResponse>>.NotFound($"Budget with id '{budgetId}' was not found.");
        }

        var expenses = budget.Expenses.Select(ExpenseMappers.ToResponse);
        return ServiceResult<IEnumerable<ExpenseResponse>>.Ok(expenses);
    }

    public Task<ServiceResult<ExpenseResponse>> GetOneExpenseOfBudget(string clerkId, string budgetId, string expenseId)
    {
        throw new NotImplementedException();
    }
    public async Task<ServiceResult<ExpenseResponse>> CreateExpense(string clerkId, string budgetId, CreateExpenseDto expense)
    {
        // TODO Not tested
        // TODO User validation

        var budget = await db.Budgets.FirstOrDefaultAsync(b => b.BudgetId.ToString() == budgetId);

        if (budget == null)
        {
            return ServiceResult<ExpenseResponse>.NotFound("Budget not found");
        }

        if (expense.ExpenseShares.Count() < 1)
        {
            return ServiceResult<ExpenseResponse>.BadRequest("You need to add at least one expense share");
        }

        var newExpense = new Expense
        {
            ExpenseId = new Guid(),
            Name = expense.Name,
            Amount = expense.Amount,
            ClerkIdPayer = expense.ClerkIdPayer,
            BudgetId = budget.BudgetId,
            Budget = budget,
            PaidOn = expense.PaidOn ?? new DateTime()
        };

        var expenseShares = expense.ExpenseShares.Select(
            expShareCreateDto => new ExpenseShare
            {
                ClerkId = expShareCreateDto.ClerkId
            }
        ).ToList();

        newExpense.Shares = expenseShares;
        // TODO WIP

        db.Expenses.Add(newExpense);

        await db.SaveChangesAsync();
        await db.Entry(newExpense).Reference(e => e.Budget).LoadAsync();

        var response = ExpenseMappers.ToResponse(newExpense);

        return ServiceResult<ExpenseResponse>.Ok(response);
    }

    public Task<ServiceResult<ExpenseResponse>> UpdateExpense(string clerkId, string budgetId, string expenseId, UpdateExpenseDto expenseDto)
    {
        throw new NotImplementedException();
    }

    public async Task<ServiceResult<bool>> DeleteExpense(string clerkId, string budgetId, string expenseId)
    {
        // TODO Guid and string...
        // TODO Optimize, order is probably not ideal...
        var expense = await db.Expenses
            .Where(e => e.BudgetId.ToString() == budgetId)
            .Where(e => e.Budget.Members.Select(m => m.ClerkId).Contains(clerkId))
            .FirstOrDefaultAsync(e => e.ExpenseId.ToString() == expenseId);

        if (expense == null)
        {
            return ServiceResult<bool>.NotFound("Expense not found");
        }

        // TODO User validation
        if (!expense.Budget.Members.Select(m => m.ClerkId.ToString()).Contains(clerkId))
        {
            ServiceResult<bool>.Unauthorized("You don't have permission to edit this budget or expense");
        }

        await db.Expenses
            .Where(e => e.ExpenseId.ToString() == expenseId)
            .ExecuteDeleteAsync();

        return ServiceResult<bool>.Ok(true);

    }
}
