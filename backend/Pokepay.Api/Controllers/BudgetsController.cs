using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Pokepay.Api.Dtos;

namespace Pokepay.Api.Controllers;

[Route("[controller]")]
public class BudgetsController(IBudgetService budgetService) : ApiControllerBase
{
  [HttpGet]
  public async Task<ActionResult<List<BudgetResponse>>> GetAll()
  {
    // var clerkId = User.FindFirst("sub")?.Value;
    // if (clerkId is null) return Unauthorized();

    var result = await budgetService.GetAllAsync(ClerkId);
    return HandleResult(result);
  }

  [HttpGet("{budgetId:guid}")]
  public async Task<ActionResult<BudgetResponse>> GetById(Guid budgetId)
  {
    //var clerkId = User.FindFirst("sub")?.Value;
    //if (clerkId is null) return NotFound("User doesn't exist");

    // How is a null check supposed to be with Guid??
    //if (budgetId.ToString() is null) return NotFound("This budget doesn't exist");

    var result = await budgetService.GetOneById(
      ClerkId,
      budgetId);
    return HandleResult(result);
  }

  [HttpPost]
  public async Task<ActionResult<BudgetResponse>> AddBudget(CreateBudgetRequest request)
  {
    //var clerkId = User.FindFirst("sub")?.Value;
    //if (clerkId is null) return NotFound("User doesn't exist");

    var budget = await budgetService.CreateBudget(ClerkId, request);

    if (!budget.Success) return HandleResult(budget);

    return CreatedAtAction(nameof(GetById), new { budgetId = budget.Data!.BudgetId }, budget.Data);
  }

  [HttpPut("{budgetId:guid}")]
  public async Task<ActionResult<BudgetResponse>> UpdateBudget(Guid budgetId, UpdateBudgetRequest request)
  {
    // var clerkId = User.FindFirst("sub")?.Value;
    // if (clerkId is null) return Unauthorized("Unauthorized request");

    var updatedBudget = await budgetService.UpdateBudget(ClerkId, budgetId, request);

    return HandleResult(updatedBudget);
  }

  [HttpDelete("{budgetId:guid}")]
  public async Task<ActionResult> DeleteBudget(Guid budgetId)
  {
    // var clerkId = User.FindFirst("sub")?.Value;
    // if (clerkId is null) return Unauthorized("Unauthorized request");

    var result = await budgetService.DeleteBudget(ClerkId, budgetId);

    //if (!deletedBudget) return NotFound();

    return HandleResult(result);
  }
}
