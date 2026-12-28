import { useAuth } from "@clerk/react";
import { mutationOptions, useQuery } from "@tanstack/react-query";
import { deleteBudget, getBudget, getBudgets } from "../adapters/api";

export const useBudgets = () => {
  const { userId, getToken } = useAuth();

  const query = useQuery({
    //including userId as a key to avoid stale data in UI
    queryKey: ["budgets", userId],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("Not signed in");
      return getBudgets({ token });
    },
  });

  return query;
};

export const useBudget = (budgetId: string) => {
  const { userId, getToken } = useAuth();
  const query = useQuery({
    queryKey: ["budget", userId, budgetId],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("Not signed in");
      return getBudget({ id: budgetId, token });
    },
  });
  return query;
};

// based on "React Examples: Contacts Tanstack Router"
// from TanStack Query docs
// https://tanstack.com/query/latest/docs/framework/react/examples/contacts-tanstack-router?path=examples%2Freact%2Fcontacts-tanstack-router%2Fsrc%2Fservices%2Fcontacts%2Fqueries.ts&panel=code

export const budgetMutations = {
  create: () => {},
  update: () => {},
  delete: () =>
    mutationOptions({
      mutationFn: async ({ id, token }: { id: string; token: string }) => {
        const a = await deleteBudget({ id, token });
        return a;
      },
    }),
};
