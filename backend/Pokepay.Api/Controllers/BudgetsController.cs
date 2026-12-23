using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Context;
using Pokepay.Api.Models;

namespace Pokepay.Api.Controllers;

[ApiController]
[Route("[controller]")]
public class BudgetsController(BudgetContext db) : ControllerBase
{

  [HttpGet]
  public string Hello()
  {
    return "Hello";
  }

  // [HttpGet]
  // public async Task<ActionResult<List<Budget>>> GetAll()
  // {
  //   await db.Budgets.ToListAsync();
  //   return Ok();

  // }

}
