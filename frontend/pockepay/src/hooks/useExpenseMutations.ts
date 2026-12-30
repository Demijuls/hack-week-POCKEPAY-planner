import { useAuth } from "@clerk/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createExpense, deleteExpense, updateExpense } from "../adapters/api";
import type { CreateExpenseRequest } from "../types/types";

export const useExpenseMutations = (budgetId: string) => {
  const { userId, getToken } = useAuth();
  const queryclient = useQueryClient();

  const auth = async () => {
    const token = await getToken();
    if (!token) throw new Error("Not signed in");
    return token;
  };

  // refreshes the list, the budget detail and the budget list
  const refresh = () =>
    queryclient.invalidateQueries({ queryKey: ["budgets", userId] });

  const create = useMutation({
    mutationFn: async (data: CreateExpenseRequest) => {
      return createExpense({ token: await auth(), budgetId, data });
    },
    // refreshes the expense list, the budget detail and budget list
    onSuccess: refresh,
  });

  const update = useMutation({
    mutationFn: async ({
      expenseId,
      data,
    }: {
      expenseId: string;
      data: CreateExpenseRequest;
    }) => updateExpense({ token: await auth(), budgetId, expenseId, data }),
    onSuccess: refresh,
  });

  const del = useMutation({
    mutationFn: async (expenseId: string) =>
      deleteExpense({ token: await auth(), budgetId, expenseId }),
    onSuccess: refresh,
  });

  return { create, update, del };
};
