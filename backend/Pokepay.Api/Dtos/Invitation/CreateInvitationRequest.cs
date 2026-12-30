using System.ComponentModel.DataAnnotations;

namespace Pokepay.Api.Dtos.Invitation;

public class CreateInvitationDto
{
    [Required]
    public string BudgetId { get; set; } = null!;
}
