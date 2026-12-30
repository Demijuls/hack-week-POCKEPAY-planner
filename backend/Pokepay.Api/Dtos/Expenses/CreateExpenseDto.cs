using System.ComponentModel.DataAnnotations;

namespace Pokepay.Api.Dtos.Expenses;


public class CreateExpenseDto
{
    [Required]
    public string Name { get; set; } = null!;

    [Required]
    public string ClerkIdPayer { get; set; } = null!;

    [Required]
    public decimal Amount { get; set; }

    [Required]
    public List<CreateExpenseShareAsPartOfExpenseDto> ExpenseShares { get; set; } = null!;

    public DateTime? PaidOn { get; set; }

    List<ExpenseShareInput> SharesParts { get; set; }
};
