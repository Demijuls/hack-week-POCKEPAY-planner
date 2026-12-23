using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Context;
using Pokepay.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Pokepay.Api.Controllers;

[ApiController]
[Route("[controller]")]
public class BudgetsController(BudgetContext db) : ControllerBase
{
  [HttpGet]
  public async Task<ActionResult<List<Budget>>> GetAll()
  {
    await db.Budgets.ToListAsync();

    return new List<Budget> { new Budget { Name = "eeee", BudgetId = "hekasjdkf" } };
  }
}
