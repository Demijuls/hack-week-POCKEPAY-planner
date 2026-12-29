using System.ComponentModel.DataAnnotations;

namespace Pokepay.Api.Models;

public class Member
{
  [Key]
  public required string ClerkId { get; set; }
  public User User { get; set; } = null!;
  public Guid BudgetId { get; set; }
  public Budget Budget { get; set; } = null!;
  public DateTimeOffset JoinedAt { get; set; } = new DateTimeOffset(DateTime.UtcNow);
  public DateTimeOffset? UpdatedAt { get; set; }
}