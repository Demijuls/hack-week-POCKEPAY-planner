using System.ComponentModel.DataAnnotations;
using Pokepay.Api.Models;

namespace Pokepay.Api.Dtos;

public class CreateBudgetRequest
{
  [Required, StringLength(200)]
  public required string Name { get; set; }

  [StringLength(500)]
  public string? Description { get; set; }
  public decimal? PlannedAmount { get; set; }
  public string? Currency { get; set; }
  public IReadOnlyList<MemberResponse[]>? Members { get; set; }
}
