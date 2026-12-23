using Microsoft.AspNetCore.Mvc;
using Pokepay.Api.Context;
using Pokepay.Api.Models;
using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Services;

namespace Pokepay.Api.Controllers;

[ApiController]
[Route("[controller]")]
public class BudgetsController(IBudgetService budgetService) : ControllerBase
{
  [HttpGet]
  public async Task<ActionResult<List<Budget>>> GetAll()
  {
    return await budgetService.GetAllAsync();
  }
}
