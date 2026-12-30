using System.ComponentModel.DataAnnotations;
namespace Pokepay.Api.Dtos.Expenses;

public class CreateExpenseShareAsPartOfExpenseDto
{
    [Required]
    public string ClerkId { get; set; } = null!;
    [Required]
    public decimal PaidAmount { get; set; }
    [Required]
    public decimal OwedAmount { get; set; }
}
