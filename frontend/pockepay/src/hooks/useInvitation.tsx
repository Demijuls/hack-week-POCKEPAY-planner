import { useAuth } from "@clerk/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  acceptInvitation,
  createInvitation,
  getInvitation,
} from "../adapters/api";

export const useInvitation = (invitationId: string) => {
  const { userId, getToken } = useAuth();

  return useQuery({
    queryKey: ["invitations", userId, invitationId],
    queryFn: async () => {
      const token = await getToken();
      if (!token) throw new Error("Not signed in");
      return getInvitation({ token, invitationId });
    },
    enabled: !!userId,
    retry: false, // an invalid invite won't become valid on retry
  });
};

export const useAcceptInvitation = () => {
  const { userId, getToken } = useAuth();
  const queryclient = useQueryClient();

  return useMutation({
    mutationFn: async (invitationId: string) => {
      const token = await getToken();
      if (!token) throw new Error("Not signed in");
      return acceptInvitation({ token, invitationId });
    },
    onSuccess: () =>
      queryclient.invalidateQueries({ queryKey: ["budgets", userId] }),
  });
};

export const useCreateInvitation = () => {
  const { getToken } = useAuth();

  return useMutation({
    mutationFn: async (budgetId: string) => {
      const token = await getToken();
      if (!token) throw new Error("Not signed in");
      return createInvitation({ token, budgetId });
    },
  });
};
