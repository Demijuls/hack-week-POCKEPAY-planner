using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Common;
using Pokepay.Api.Context;
using Pokepay.Api.Dtos.Invitation;
using Pokepay.Api.Mappers;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public class InvitationService(AppDBContext db) : IInvitationService
{
    public async Task<ServiceResult<InvitationResponse>> CreateInvitation(string clerkId, string budgetId)
    {
        var budget = await db.Budgets
            .Where(b => b.BudgetId.ToString() == budgetId && b.Members.Any(m => m.ClerkId == clerkId))
            .FirstOrDefaultAsync();

        if (budget is null)
        {
            return ServiceResult<InvitationResponse>.NotFound("Budget not found");
        }

        var user = await db.Users.Where(u => u.ClerkId.ToString() == clerkId).FirstOrDefaultAsync();

        Invitation newInvitation = new()
        {
            InvitationId = Guid.NewGuid(),
            BudgetId = budget.BudgetId,
            Budget = budget,
            InvitedByClerkId = clerkId,
            InvitedByUser = user!,
        };

        await db.Invitations.AddAsync(newInvitation);

        await db.SaveChangesAsync();

        return ServiceResult<InvitationResponse>.Ok(newInvitation.ToResponse());
    }

    public async Task<ServiceResult<InvitationResponse>> GetInvitation(string invitationId)
    {
        var invitation = await db.Invitations.Include(i => i.Budget).Where(inv => inv.InvitationId.ToString() == invitationId).FirstOrDefaultAsync();

        if (invitation is null)
        {
            return ServiceResult<InvitationResponse>.NotFound("Invitation not found");
        }

        return ServiceResult<InvitationResponse>.Ok(invitation.ToResponse());
    }

    public async Task<ServiceResult<InvitationAcceptedResponse>> AcceptInvitation(string clerkId, string invitationId)
    {
        // TODO Duplicated code
        var invitation = await db.Invitations.Include(inv => inv.Budget).ThenInclude(b => b.Members).Where(inv => inv.InvitationId.ToString() == invitationId).FirstOrDefaultAsync();

        if (invitation is null)
        {
            return ServiceResult<InvitationAcceptedResponse>.NotFound("Invitation not found");
        }

        var budget = invitation.Budget;

        // TODO Copied from BudgetService, duplicated code and messy solution
        if (!await db.Users.AnyAsync(u => u.ClerkId == clerkId))
        {
            db.Users.Add(new User { ClerkId = clerkId });
        }

        budget.Members.Add(new Member { ClerkId = clerkId });

        await db.SaveChangesAsync();

        InvitationAcceptedResponse invitationAccepted = new(invitation.BudgetId);
        return ServiceResult<InvitationAcceptedResponse>.Ok(invitationAccepted);
    }
}
