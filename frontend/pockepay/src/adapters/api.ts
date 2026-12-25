import type { Budget } from "../types/types";

export const baseUrl = import.meta.env.VITE_API_URL;

export const budgetsPath = "/budgets";

export const api = {
  get: async <T>(token: string, endpoint: string): Promise<T> => {
    if (!token) throw new Error("Not signed in");
    if (!baseUrl) throw new Error("VITE_API_URL is not set");
    const res = await fetch(`${baseUrl}${endpoint}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) throw new Error(`Request failed, ${res.status}`);
    return res.json() as Promise<T>;
  },
};

export const getBudgets = (token: string) =>
  api.get<Budget[]>(token, budgetsPath);
