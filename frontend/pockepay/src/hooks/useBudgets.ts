import { useAuth } from "@clerk/react";
import { getBudgets } from "../adapters/api";
import { useQuery } from "@tanstack/react-query";

export const useBudgets = () => {
  const { userId, getToken } = useAuth();

  const query = useQuery({
    //including userId as a key to avoid stale data in UI
    queryKey: ["budgets", userId],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("Not signed in");
      return getBudgets(token);
    },
  });

  return query;
};
