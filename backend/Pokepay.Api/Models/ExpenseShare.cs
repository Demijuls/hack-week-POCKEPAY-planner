namespace Pokepay.Api.Models;

public class ExpenseShare
{
  public Guid ExpenseShareId { get; set; }
  public Guid ExpenseId { get; set; }
  public Expense Expense { get; set; } = null!;
  public string ClerkId { get; set; } = null!;
  public User User { get; set; } = null!;
  public decimal PaidAmount { get; set; }
  public decimal OwedAmount { get; set; }
}