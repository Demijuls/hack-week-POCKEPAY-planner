namespace Pokepay.Api.Models;

public class ExpenseShare
{
  public Guid ExpenseShareId { get; set; }
  public required Guid ExpenseId { get; set; }
  public Expense Expense { get; set; } = null!;
  public required Guid UserId { get; set; }
  public User User { get; set; } = null!;
  public decimal PaidAmount { get; set; }
}