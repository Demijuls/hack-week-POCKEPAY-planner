using System.Globalization;

namespace Pokepay.Api.Models;

public class Expense
{
  public Guid ExpenseId { get; set; }
  public Guid BudgetId { get; set; }
  public Budget Budget { get; set; } = null!;
  public required string Name { get; set; }
  public required decimal Amount { get; set; }

  public List<ExpenseShare> Shares { get; set; } = [];
  public DateOnly PaidOn { get; set; } = new DateOnly();
  public DateTimeOffset CreatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);
  public DateTimeOffset? UpdatedAt { get; set; }
  // public required string Currency { get; set; }
  // public bool IsPayment { get; set; }
  // public List<ExpenseShare> Shares { get; set; } = [];
  // public DateOnly PaidOn { get; set; } = new DateOnly();
  // public DateTimeOffset CreatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);
}

