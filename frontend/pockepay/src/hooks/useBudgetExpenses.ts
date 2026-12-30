import { useAuth } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";
import { getBudgetExpenses } from "../adapters/api";

export const useBudgetExpenses = (budgetId: string) => {
  const { userId, getToken } = useAuth();

  return useQuery({
    queryKey: ["budgets", userId, budgetId, "expenses"],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("Not signed in");
      return getBudgetExpenses({ token, budgetId });
    },
    enabled: !!userId,
  });
};
