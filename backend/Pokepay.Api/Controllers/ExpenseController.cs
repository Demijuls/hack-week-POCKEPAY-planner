using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Dtos.Expenses;

namespace Pokepay.Api.Controllers;

[Route("budgets")]
public class ExpenseController(IExpenseService expenseService) : ApiControllerBase
{
    [HttpGet("{budgetId}/expenses")]
    public async Task<ActionResult> GetAllExpensesOfBudget(string budgetId)
    {
        var result = await expenseService.GetAllExpensesOfBudget(ClerkId, budgetId);
        return HandleResult(result);
    }

    [HttpGet("{budgetId}/expenses/{expenseId}")]
    public async Task<ActionResult> GetOneExpenseOfBudget(string budgetId, string expenseId)
    {
        var result = await expenseService.GetOneExpenseOfBudget(ClerkId, budgetId, expenseId);
        return HandleResult(result);
    }

    // TODO "expenses" or "expense"
    [HttpPost("{budgetId}/expenses")]
    public async Task<ActionResult> CreateExpense(string budgetId, CreateExpenseDto data)
    {
        var result = await expenseService.CreateExpense(ClerkId, budgetId, data);
        return HandleResult(result);
    }

    [HttpPut("{budgetId}/expenses/{expenseId}")]
    public async Task<ActionResult> UpdateExpense(string budgetId, string expenseId, UpdateExpenseDto data)
    {
        var result = await expenseService.UpdateExpense(ClerkId, budgetId, expenseId, data);
        return HandleResult(result);
    }

    [HttpDelete("{budgetId}/expenses/{expenseId}")]
    public async Task<ActionResult> DeleteExpense(string budgetId, string expenseId)
    {
        var result = await expenseService.DeleteExpense(ClerkId, budgetId, expenseId);
        return HandleResult(result);
    }

}
