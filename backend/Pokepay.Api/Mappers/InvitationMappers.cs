using Pokepay.Api.Dtos.Invitation;
using Pokepay.Api.Models;

namespace Pokepay.Api.Mappers;

public static class InvitationMappers
{
    public static InvitationResponse ToResponse(this Invitation invitation) => new(
        invitation.InvitationId.ToString(),
        invitation.Budget.Name,
        $"Placeholder User name for user {invitation.InvitedByClerkId}!"
    );
}
