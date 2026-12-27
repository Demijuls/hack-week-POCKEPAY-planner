export type Budget = {
  budgetId: string;
  name: string;
};

export type CreateBudgetDTO = {
  name: string;
  description?: string;
  plannedAmount?: number;
};
