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
  createdAt: string;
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
  clerkId: string;
  joinedAt: string;
};

export type ExpenseShare = {
  ExpenseShareId: string; // match whatever the API actually sends
  paidAmount: number;
  owedAmount: number;
};

export type Expense = {
  expenseId: string;
  budgetId: string;
  name: string;
  amount: number;
  isPayment: boolean;
  isPersonal: boolean;
  paidOn: string;
  createdAt: string;
  shares: ExpenseShare[];
};
