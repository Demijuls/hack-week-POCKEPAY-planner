namespace Pokepay.Api.Dtos.Expenses;

public record ExpenseShareResponse(string ClerkId, decimal PaidAmount, decimal OwedAmount);