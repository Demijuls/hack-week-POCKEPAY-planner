using System.ComponentModel.DataAnnotations;

namespace Pokepay.Api.Models;

public class CreateBudgetRequest()
{
  [Required]
  public required string Name { get; set; }
  public string? Description { get; set; }
  public decimal? PlannedAmount { get; set; }
}
