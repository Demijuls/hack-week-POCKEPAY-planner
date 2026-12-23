using System;
using Microsoft.EntityFrameworkCore;
using Pokepay.Api.Models;

namespace Pokepay.Api.Context;

public class BudgetContext(DbContextOptions<BudgetContext> options) : DbContext(options)
{
  public DbSet<Budget> Budgets => Set<Budget>();

}
