namespace Pokepay.Api.Models;

public class Invitation
{
    public Guid InvitationId { get; set; }

    public Guid BudgetId { get; set; }

    public Budget Budget { get; set; } = null!;

    public string InvitedByClerkId { get; set; } = null!;

    public User InvitedByUser { get; set; } = null!;

}
