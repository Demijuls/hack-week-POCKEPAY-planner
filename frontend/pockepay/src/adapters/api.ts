import type { Budget } from "../pages/Dashboard";

export const baseUrl = import.meta.env.VITE_API_URL;

export const budgetsPath = "/budgets";

export const api = {
  get: async <T>(endpoint: string): Promise<T> => {
    const res = await fetch(`${baseUrl}${endpoint}`);
    if (!baseUrl) throw new Error("VITE_API_URL is not set");
    if (!res.ok) throw new Error(`Request failed, ${res.status}`);
    return res.json() as Promise<T>;
  },
};

export const getBudgets = () => api.get<Budget[]>(budgetsPath);
