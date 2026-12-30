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
  clerkIdPayer: string;
};

export type ExpenseShare = {
  expenseShareId: string;
  clerkId: string;
  paidAmount: number;
  owedAmount: number;
};

export type CreateExpenseRequest = {
  name: string;
  amount: number;
  paidOn: string; // "YYYY-MM-DD"
  clerkIdPayer: string;
  expenseShares: { clerkId: string }[];
};

export type Invitation = {
  invitationId: string;
  budgetId: string;
  budgetName: string;
  invitedBy: string;
};

export type expenseShare = { clerkId: string; owedAmount?: number }[];
