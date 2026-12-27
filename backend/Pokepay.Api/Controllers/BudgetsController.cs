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
    var userId = User.FindFirst("sub")?.Value;
    if (userId is null) return Unauthorized();

    return await budgetService.GetAllAsync(userId);
  }

  [HttpGet("{budgetId}")]
  public async Task<ActionResult<BudgetResponse>> GetById(string budgetId)
  {
    var userId = User.FindFirst("sub")?.Value;
    if (userId is null) return NotFound("User doesn't exist");

    if (budgetId is null) return NotFound("This budget doesn't exist");

    return await budgetService.GetOneById(budgetId);
  }

  [HttpPost]
  public async Task<ActionResult<BudgetResponse>> AddBudget(CreateBudgetRequest request)
  {
    var userId = User.FindFirst("sub")?.Value;
    if (userId is null) return NotFound("User doesn't exist");

    var budget = await budgetService.CreateBudget(userId, request);
    // Console.WriteLine("im running the create");
    return CreatedAtAction(nameof(GetById),
    new { budgetId = budget.BudgetId },
    budget);
  }

  [HttpPut("{budgetId}")]
  public async Task<ActionResult<BudgetResponse>> UpdateBudget(string budgetId, UpdateBudgetRequest request)
  {
    var userId = User.FindFirst("sub")?.Value;
    if (userId is null) return Unauthorized("Unauthorized request");

    var updatedBudget = await budgetService.UpdateBudget(budgetId, request, userId);

    return updatedBudget is null ? NotFound("Couldn't find budget") : Ok(updatedBudget);
  }
}
