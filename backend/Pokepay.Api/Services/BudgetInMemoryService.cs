using System;
using System.Collections.Concurrent;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public class BudgetInMemoryService : IBudgetService
{

  private readonly ConcurrentDictionary<string, Budget> _budgets = new();
  public Task<List<Budget>> GetAllAsync() => Task.FromResult<List<Budget>>(_budgets.Values.ToList());
}
