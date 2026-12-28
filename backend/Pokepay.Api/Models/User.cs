namespace Pokepay.Api.Models;

public class User
{
  public Guid UserId { get; set; }
  public required string ClerkId { get; set; }
  public DateTimeOffset CreatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);
  public DateTimeOffset? UpdatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);

  public List<ExpenseShare> Shares { get; set; } = [];
}