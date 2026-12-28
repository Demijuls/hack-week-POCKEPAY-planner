import { useAuth } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";
import { getBudget } from "../adapters/api";

export const useBudget = (budgetId: string) => {
  const { userId, getToken } = useAuth();
  const query = useQuery({
    queryKey: ["budgets", userId, budgetId],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("Not signed in");
      return getBudget({ id: budgetId, token });
    },
  });
  return query;
};
