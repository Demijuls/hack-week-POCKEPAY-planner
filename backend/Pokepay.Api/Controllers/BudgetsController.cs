using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Context;
using Pokepay.Api.Models;
using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Services;
using Microsoft.AspNetCore.Authorization;

namespace Pokepay.Api.Controllers;

[ApiController]
[Route("[controller]")]
[Authorize(Policy = "from-app")]
public class BudgetsController(IBudgetService budgetService) : ControllerBase
{
  [HttpGet]
  public async Task<ActionResult<List<Budget>>> GetAll()
  {
    var userId = User.FindFirst("sub")?.Value;
    if (userId is null) return Unauthorized();

    return await budgetService.GetAllAsync(userId);
  }
}
