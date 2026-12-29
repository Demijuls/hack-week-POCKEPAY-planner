export type Budget = {
  budgetId: string;
  ownerId: string;
  name: string;
  description: string | null;
  plannedAmount: number | null;
  currency: string;
  // expenses: Expense[];
  members: Member[];
  spentAmount: number;
};

export type CreateBudgetDTO = {
  name: string;
  description?: string | null;
  plannedAmount?: number | null;
  currency?: string | null;
  members?: Member[];
};

export type UpdateBudgetRequest = {
  name: string;
  description?: string | null;
  plannedAmount?: number | null;
  currency?: string | null;
  members?: Member[];
};

export type Member = {
  userId: string;
  joinedAt: string;
};
