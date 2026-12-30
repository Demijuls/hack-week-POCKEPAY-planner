using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Dtos.Invitation;
using Pokepay.Api.Services;

namespace Pokepay.Api.Controllers;

public class InvitationController(IInvitationService invitationService) : ApiControllerBase
{
    [HttpPost("budgets/{budgetId}/invite")]
    public async Task<ActionResult<InvitationResponse>> CreateInvitation(string budgetId)
    {
        var result = await invitationService.CreateInvitation(ClerkId, budgetId);
        return HandleResult(result);
    }

    [HttpGet("invite/{invitationId}")]
    public async Task<ActionResult<InvitationResponse>> GetInvitation(string invitationId)
    {
        var result = await invitationService.GetInvitation(invitationId);
        return HandleResult(result);
    }

    [HttpPost("invite/{invitationId}")]
    public async Task<ActionResult<InvitationAcceptedResponse>> AcceptInvitation(string invitationId)
    {
        var result = await invitationService.AcceptInvitation(ClerkId, invitationId);
        return HandleResult(result);
    }
}
