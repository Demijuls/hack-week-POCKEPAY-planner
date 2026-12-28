using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Models;
using Pokepay.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Pokepay.Api.Dtos;

namespace Pokepay.Api.Controllers;

[ApiController]
[Route("[controller]")]
[Authorize(Policy = "from-app")]
public class BudgetsController(IBudgetService budgetService) : ControllerBase
{
  [HttpGet]
  public async Task<ActionResult<List<BudgetResponse>>> GetAll()
  {
    var clerkId = User.FindFirst("sub")?.Value;
    if (clerkId is null) return Unauthorized();

    return await budgetService.GetAllAsync(clerkId);
  }

  [HttpGet("{budgetId}")]
  public async Task<ActionResult<BudgetResponse>> GetById(Guid budgetId)
  {
    var clerkId = User.FindFirst("sub")?.Value;
    if (clerkId is null) return NotFound("User doesn't exist");

    // TODO How is a null check supposed to be with Guid??
    if (budgetId.ToString() is null) return NotFound("This budget doesn't exist");

    return await budgetService.GetOneById(
      clerkId,
      budgetId);
  }

  [HttpPost]
  public async Task<ActionResult<BudgetResponse>> AddBudget(CreateBudgetRequest request)
  {
    var clerkId = User.FindFirst("sub")?.Value;
    if (clerkId is null) return NotFound("User doesn't exist");

    var budget = await budgetService.CreateBudget(clerkId, request);
    return CreatedAtAction(nameof(GetById),
    new { budgetId = budget.BudgetId },
    budget);
  }

  [HttpPut("{budgetId}")]
  public async Task<ActionResult<BudgetResponse>> UpdateBudget(Guid budgetId, UpdateBudgetRequest request)
  {
    var userId = User.FindFirst("sub")?.Value;
    if (userId is null) return Unauthorized("Unauthorized request");

    var updatedBudget = await budgetService.UpdateBudget(budgetId, request, userId);

    return updatedBudget is null ? NotFound("Couldn't find budget") : Ok(updatedBudget);
  }

  [HttpDelete("{budgetId}")]
  public async Task<ActionResult> DeleteBudget(Guid budgetId)
  {
    var userId = User.FindFirst("sub")?.Value;
    if (userId is null) return Unauthorized("Unauthorized request");

    var deletedBudget = await budgetService.DeleteBudget(budgetId, userId);

    if (!deletedBudget) return NotFound();

    return NoContent();
  }
}
