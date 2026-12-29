import { useAuth } from "@clerk/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createExpense } from "../adapters/api";
import type { CreateExpenseRequest } from "../types/types";

export const useExpenseMutations = (budgetId: string) => {
  const { userId, getToken } = useAuth();
  const queryclient = useQueryClient();

  const create = useMutation({
    mutationFn: async (data: CreateExpenseRequest) => {
      const token = await getToken();
      if (!token) throw new Error("Not signed in");
      return createExpense({ token, budgetId, data });
    },
    // refreshes the expense list, the budget detail and budget list
    onSuccess: () =>
      queryclient.invalidateQueries({ queryKey: ["budgets", userId] }),
  });

  return { create };
};
