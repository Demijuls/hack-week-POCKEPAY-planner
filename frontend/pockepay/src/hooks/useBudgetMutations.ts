import { useAuth } from "@clerk/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBudget, deleteBudget, updateBudget } from "../adapters/api";
import type { CreateBudgetDTO, UpdateBudgetRequest } from "../types/types";

// based on "React Examples: Contacts Tanstack Router"
// from TanStack Query docs
// https://tanstack.com/query/latest/docs/framework/react/examples/contacts-tanstack-router?path=examples%2Freact%2Fcontacts-tanstack-router%2Fsrc%2Fservices%2Fcontacts%2Fqueries.ts&panel=code

export const useBudgetMutations = () => {
  const { userId, getToken } = useAuth();
  const queryclient = useQueryClient();

  const auth = async () => {
    const token = await getToken();
    if (!token) throw new Error("Not signed in");
    return token;
  };

  const refresh = () => {
    queryclient.invalidateQueries({ queryKey: ["budgets", userId] });
  };

  const create = useMutation({
    mutationFn: async (data: CreateBudgetDTO) => {
      return createBudget({ token: await auth(), data });
    },
    onSuccess: () => refresh(),
  });

  const update = useMutation({
    mutationFn: async ({
      data,
      id,
    }: {
      data: UpdateBudgetRequest;
      id: string;
    }) => {
      return updateBudget({ token: await auth(), data, id });
    },
    onSuccess: () => refresh(),
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      return deleteBudget({ token: await auth(), id });
    },
    onSuccess: (_data, id) => {
      queryclient.removeQueries({ queryKey: ["budgets", userId, id] });
      return refresh();
    },
  });
  return { create, update, del };
};
