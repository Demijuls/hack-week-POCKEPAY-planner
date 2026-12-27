using System.ComponentModel.DataAnnotations;

namespace Pokepay.Api.Dtos;

public class UpdateBudgetRequest()
{
  [Required]
  public string Name { get; set; }
  public string? Description { get; set; }
  public decimal? PlannedAmount { get; set; }

  // TODO Copy the rest from Create
}