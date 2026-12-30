namespace Pokepay.Api.Models;

public class Budget
{
  public Guid BudgetId { get; set; }
  public required string Name { get; set; }
  public string? Description { get; set; }

  public required string OwnerId { get; set; }
  public User Owner { get; set; } = null!;
  public decimal? PlannedAmount { get; set; }
  public string? Currency { get; set; }

  public List<Expense> Expenses { get; set; } = [];
  public List<Member> Members { get; set; } = [];

  public List<Invitation> Invitations { get; set; } = [];

  public DateTimeOffset CreatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);
  public DateTimeOffset? UpdatedAt { get; set; }
}
