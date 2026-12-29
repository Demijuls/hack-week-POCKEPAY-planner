namespace Pokepay.Api.Models;

public class ExpenseShare
{
  public Guid ExpenseShareId { get; set; }
  public required Guid ExpenseId { get; set; }
  public Expense Expense { get; set; } = null!;
  public required string ClerkId { get; set; }
  public User User { get; set; } = null!;
  public decimal PaidAmount { get; set; }

  public decimal OwedAmount { get; set; }
}