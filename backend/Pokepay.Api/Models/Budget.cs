namespace Pokepay.Api.Models;

public class Budget
{
  public string BudgetId { get; set; }
  public required string Name { get; set; }
  public string? Description { get; set; }

  // public string OwnerId { get; set; }
  // public User Owner { get; set; }

  public decimal PlannedAmount { get; set; }
  // public List<Expense> Expenses { get; set; } = [];
  // public List<Member> Members { get; set; } = [];

  public DateTimeOffset CreatedAt { get; set; } = new DateTimeOffset(DateTime.Now);
  public DateTimeOffset UpdatedAt { get; set; } = new DateTimeOffset(DateTime.Now);
  public DateTimeOffset DeletedAt { get; set; } = new DateTimeOffset(DateTime.Now);
}
