using Pokepay.Api.Common;
using Pokepay.Api.Dtos.Invitation;

namespace Pokepay.Api.Services;

public interface IInvitationService
{
    public Task<ServiceResult<InvitationResponse>> CreateInvitation(string clerkId, string budgetId);
    public Task<ServiceResult<InvitationResponse>> GetInvitation(string invitationId);
    public Task<ServiceResult<InvitationAcceptedResponse>> AcceptInvitation(string clerkId, string invitationId);
}
