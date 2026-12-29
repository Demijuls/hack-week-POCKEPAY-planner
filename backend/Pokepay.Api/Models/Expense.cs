using System.Globalization;

namespace Pokepay.Api.Models;

public class Expense
{
  public Guid ExpenseId { get; set; }
  public Guid BudgetId { get; set; }
  public Budget Budget { get; set; } = null!;
  public string Name { get; set; }
  public decimal Amount { get; set; }

  public List<ExpenseShare> Shares { get; set; } = [];
  public DateTime PaidOn { get; set; }
  public DateTimeOffset CreatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);
  public DateTimeOffset? UpdatedAt { get; set; }

  // public required string Currency { get; set; }
  // public List<ExpenseShare> Shares { get; set; } = [];
  // public DateOnly PaidOn { get; set; } = new DateOnly();
  // public DateTimeOffset CreatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);
}

