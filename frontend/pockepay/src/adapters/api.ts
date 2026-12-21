import type { Budget } from "../pages/Dashboard";

export const basePath = "/budgets";

export const api = {
  get: async <T>(endpoint: string): Promise<T> => {
    const res = await fetch(`${basePath}${endpoint}`);
    if (!res.ok) throw new Error(`Request failed, ${res.status}`);
    return res.json() as Promise<T>;
  },
};

export const getBudgets = () => api.get<Budget[]>("");
