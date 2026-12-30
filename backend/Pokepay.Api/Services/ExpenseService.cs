using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Common;
using Pokepay.Api.Context;
using Pokepay.Api.Dtos;
using Pokepay.Api.Dtos.Expenses;
using Pokepay.Api.Mappers;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public class ExpenseService(AppDBContext db) : IExpenseService
{
    public async Task<ServiceResult<IEnumerable<ExpenseResponse>>> GetAllExpensesOfBudget(string clerkId, Guid budgetId)
    {
        var memberIds = await GetMemberIdsAsync(budgetId);
        if (!memberIds.Contains(clerkId))
            return ServiceResult<IEnumerable<ExpenseResponse>>.NotFound("Budget not found");

        var expenses = await db.Expenses.AsNoTracking()
          .Include(e => e.Shares)
          .Where(e => e.BudgetId == budgetId && (!e.IsPersonal || e.Shares.Any(s => s.ClerkId == clerkId)))
          .OrderByDescending(e => e.PaidOn).ThenByDescending(e => e.CreatedAt)
          .ToListAsync();

        return ServiceResult<IEnumerable<ExpenseResponse>>.Ok(expenses.Select(ExpenseMappers.ToResponse).ToList());
    }

    public async Task<ServiceResult<ExpenseResponse>> GetOneExpenseOfBudget(string clerkId, Guid budgetId, Guid expenseId)
    {
        var expense = await VisibleTo(clerkId).AsNoTracking().Include(e => e.Shares)
          .FirstOrDefaultAsync(e => e.ExpenseId == expenseId && e.BudgetId == budgetId);

        if (expense is null) return ServiceResult<ExpenseResponse>.NotFound("Expense not found");
        return ServiceResult<ExpenseResponse>.Ok(ExpenseMappers.ToResponse(expense));
    }

    public async Task<ServiceResult<ExpenseResponse>> CreateExpense(string clerkId, Guid budgetId, CreateExpenseDto dto)
    {
        var memberIds = await GetMemberIdsAsync(budgetId);
        if (!memberIds.Contains(clerkId))
            return ServiceResult<ExpenseResponse>.NotFound("Budget not found");

        var payer = string.IsNullOrWhiteSpace(dto.ClerkIdPayer) ? clerkId : dto.ClerkIdPayer;
        var splitWith = dto.ExpenseShares.Select(s => s.ClerkId).ToList();

        var error = Validate(clerkId, dto.Name, dto.Amount, payer, splitWith, memberIds);
        if (error is not null) return ServiceResult<ExpenseResponse>.BadRequest(error);

        var amount = RoundMoney(dto.Amount);
        var shares = BuildEqualShares(amount, payer, splitWith);

        var newExpense = new Expense
        {
            ExpenseId = Guid.NewGuid(),
            BudgetId = budgetId,
            Name = dto.Name.Trim(),
            Amount = amount,
            ClerkIdPayer = payer,
            PaidOn = dto.PaidOn ?? DateTime.UtcNow.Date,
            IsPersonal = IsPersonal(shares, payer),
            Shares = shares,
        };

        db.Expenses.Add(newExpense);
        await db.SaveChangesAsync();

        return ServiceResult<ExpenseResponse>.Ok(ExpenseMappers.ToResponse(newExpense));
    }

    public async Task<ServiceResult<ExpenseResponse>> UpdateExpense(string clerkId, Guid budgetId, Guid expenseId, CreateExpenseDto dto)
    {
        var expense = await VisibleTo(clerkId).Include(e => e.Shares)
          .FirstOrDefaultAsync(e => e.ExpenseId == expenseId && e.BudgetId == budgetId);

        if (expense is null) return ServiceResult<ExpenseResponse>.NotFound("Expense not found");

        var memberIds = await GetMemberIdsAsync(budgetId);
        var payer = string.IsNullOrWhiteSpace(dto.ClerkIdPayer) ? clerkId : dto.ClerkIdPayer;
        var splitWith = dto.ExpenseShares.Select(s => s.ClerkId).ToList();

        var error = Validate(clerkId, dto.Name, dto.Amount, payer, splitWith, memberIds);
        if (error is not null) return ServiceResult<ExpenseResponse>.BadRequest(error);

        var amount = RoundMoney(dto.Amount);
        var shares = BuildEqualShares(amount, payer, splitWith);

        expense.Name = dto.Name.Trim();
        expense.Amount = amount;
        expense.ClerkIdPayer = payer;
        expense.PaidOn = dto.PaidOn ?? expense.PaidOn;
        expense.IsPersonal = IsPersonal(shares, payer);
        expense.UpdatedAt = DateTimeOffset.UtcNow;

        // replace the shares: the old ones become orphans and are deleted
        expense.Shares.Clear();
        expense.Shares.AddRange(shares);

        await db.SaveChangesAsync();
        return ServiceResult<ExpenseResponse>.Ok(ExpenseMappers.ToResponse(expense));
    }

    public async Task<ServiceResult<bool>> DeleteExpense(string clerkId, Guid budgetId, Guid expenseId)
    {
        var deleted = await VisibleTo(clerkId)
          .Where(e => e.ExpenseId == expenseId && e.BudgetId == budgetId)
          .ExecuteDeleteAsync(); // shares are removed by the database cascade

        if (deleted == 0) return ServiceResult<bool>.NotFound("Expense not found");
        return ServiceResult<bool>.NoContent();
    }

    // ---- helpers ----

    // expenses in budgets I'm a member of, minus other people's personal ones
    private IQueryable<Expense> VisibleTo(string clerkId) =>
      db.Expenses.Where(e =>
        e.Budget.Members.Any(m => m.ClerkId == clerkId) &&
        (!e.IsPersonal || e.Shares.Any(s => s.ClerkId == clerkId)));

    private async Task<HashSet<string>> GetMemberIdsAsync(Guid budgetId) =>
      (await db.Budgets.Where(b => b.BudgetId == budgetId)
        .SelectMany(b => b.Members.Select(m => m.ClerkId))
        .ToListAsync()).ToHashSet();

    private static string? Validate(string clerkId, string? name, decimal amount, string payer,
      IReadOnlyCollection<string> splitWith, HashSet<string> memberIds)
    {
        if (string.IsNullOrWhiteSpace(name)) return "Name is required";
        if (name.Trim().Length > 200) return "Name is too long";
        if (RoundMoney(amount) <= 0) return "Amount must be greater than 0";
        if (splitWith.Count < 1) return "You need to add at least one expense share";
        if (splitWith.Distinct().Count() != splitWith.Count) return "The same person is in the split twice";
        if (!memberIds.Contains(payer) || splitWith.Any(id => !memberIds.Contains(id)))
            return "Everyone in an expense must be a member of the budget";
        if (payer != clerkId && !splitWith.Contains(clerkId))
            return "You can only add expenses that involve you";
        return null;
    }

    private static decimal RoundMoney(decimal amount) =>
      decimal.Round(amount, 2, MidpointRounding.AwayFromZero);

    private static List<ExpenseShare> BuildEqualShares(decimal amount, string payer, IReadOnlyCollection<string> splitWith)
    {
        // work in cents so the shares always add up to the exact amount
        var cents = (long)(amount * 100);
        var baseCents = cents / splitWith.Count;
        var remainder = cents % splitWith.Count;

        var shares = splitWith.Select((id, i) => new ExpenseShare
        {
            ClerkId = id,
            OwedAmount = (baseCents + (i < remainder ? 1 : 0)) / 100m,
            PaidAmount = id == payer ? amount : 0m,
        }).ToList();

        // payer paid but isn't part of the split: still needs a row to hold what they paid
        if (!splitWith.Contains(payer))
            shares.Add(new ExpenseShare { ClerkId = payer, OwedAmount = 0m, PaidAmount = amount });

        return shares;
    }

    public static List<ExpenseShare> BuildShares(
    decimal amount, string payer, IReadOnlyList<ExpenseShareInput> splitWith)
    {
        if (splitWith.All(s => s.OwedAmount is null))
            return BuildEqualShares(amount, payer, splitWith.Select(s => s.ClerkId).ToList());

        var shares = splitWith
            .Select(s => new ExpenseShare { ClerkId = s.ClerkId, OwedAmount = RoundMoney(s.OwedAmount!.Value) })
            .ToList();

        var payerShare = shares.FirstOrDefault(s => s.ClerkId == payer);
        if (payerShare is null)
            shares.Add(new ExpenseShare { ClerkId = payer, OwedAmount = 0, PaidAmount = RoundMoney(amount) });
        else
            payerShare.PaidAmount = RoundMoney(amount);

        return shares;
    }

    private static bool IsPersonal(List<ExpenseShare> shares, string payer) =>
      shares.Count == 1 && shares[0].ClerkId == payer;
}
