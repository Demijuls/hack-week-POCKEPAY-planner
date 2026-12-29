import { useAuth } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";
import { getBudgets } from "../adapters/api";

export const useBudgets = () => {
  const { userId, getToken } = useAuth();

  const query = useQuery({
    //including userId as a key to avoid stale data in UI
    queryKey: ["budgets", userId, "list"],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("Not signed in");
      return getBudgets({ token });
    },
  });

  return query;
};

// export const useDeleteBudget = () => {
//   const { userId, getToken } = useAuth();
//   const queryclient = useQueryClient();

//   return useMutation({
//     mutationFn: async (budgetId: string) => {
//       const token = await getToken();
//       if (!token) throw new Error("Not signed in");
//       return deleteBudget({ id: budgetId, token });
//     },
//     onSuccess: () =>
//       queryclient.invalidateQueries({ queryKey: ["budgets", userId] }),
//   });
// };
