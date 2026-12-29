using System.Globalization;

namespace Pokepay.Api.Models;

public class Expense
{
  public Guid ExpenseId { get; set; }
  public Guid BudgetId { get; set; }
  public Budget Budget { get; set; } = null!;
  public string Name { get; set; } = null!;
  public decimal Amount { get; set; }
  public string ClerkIdPayer { get; set; } = null!;

  public List<ExpenseShare> Shares { get; set; } = [];
  public DateTime PaidOn { get; set; }
  public bool IsPayment { get; set; } //marks the expense as a settlement if someone owns to someone, not a real spent; who ows whom count settlements too, but doesn't add up to the total balance in AmountSpent
  public bool IsPersonal { get; set; } //to filter out all expenses marked only for one user from group budgets
  public DateTimeOffset CreatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);
  public DateTimeOffset? UpdatedAt { get; set; }

  // public required string Currency { get; set; }
  // public List<ExpenseShare> Shares { get; set; } = [];
  // public DateOnly PaidOn { get; set; } = new DateOnly();
  // public DateTimeOffset CreatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);
}

