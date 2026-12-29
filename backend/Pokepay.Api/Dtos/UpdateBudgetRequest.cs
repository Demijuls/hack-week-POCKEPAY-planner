using System.ComponentModel.DataAnnotations;

namespace Pokepay.Api.Dtos;

public class UpdateBudgetRequest()
{
  [Required, StringLength(200)]
  public required string Name { get; set; }

  [StringLength(500)]
  public string? Description { get; set; }

  public decimal? PlannedAmount { get; set; }
  public string? Currency { get; set; }
  public IReadOnlyList<MemberResponse[]>? Members { get; set; }
}