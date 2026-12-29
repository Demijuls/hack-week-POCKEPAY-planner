using System.ComponentModel.DataAnnotations;

namespace Pokepay.Api.Models;

public class User
{
  [Key]
  public required string ClerkId { get; set; }
  public DateTimeOffset CreatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);
  public DateTimeOffset? UpdatedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);

  public List<ExpenseShare> Shares { get; set; } = [];
}