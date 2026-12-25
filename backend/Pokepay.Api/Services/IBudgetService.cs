using System;
using Pokepay.Api.Models;

namespace Pokepay.Api.Services;

public interface IBudgetService
{
  Task<List<Budget>> GetAllAsync(string userId);
}
