import type {
  Budget,
  UpdateBudgetRequest,
  CreateExpenseRequest,
  Expense,
  Invitation,
} from "../types/types";

export const baseUrl = import.meta.env.VITE_API_URL;

export const send = async <T, O = object>({
  method,
  path,
  data,
  token,
}: {
  method: string;
  path: string;
  data?: O;
  token?: string;
}): Promise<T> => {
  if (!token) throw new Error("Not authorized");
  if (!baseUrl) throw new Error("VITE_API_URL is not set");

  const opts: {
    method: string;
    headers: { [key: string]: string };
    body?: string;
  } = { method, headers: {} };

  opts.headers["Authorization"] = `Bearer ${token}`;

  if (data) {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(data);
  }

  const res = await fetch(`${baseUrl}${path}`, opts);

  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  if (res.status === 204) return undefined as T;
  return await res.json();
};

export const get = <T>({ path, token }: { path: string; token?: string }) => {
  return send<T>({ method: "GET", path, token });
};

export const post = <T, O = object>({
  path,
  data,
  token,
}: {
  path: string;
  data: O;
  token?: string;
}) => {
  return send<T, O>({ method: "POST", path, data, token });
};

export const put = <T, O = object>({
  path,
  data,
  token,
}: {
  path: string;
  data: O;
  token?: string;
}) => {
  return send<T, O>({ method: "PUT", path, data, token });
};

export const del = <T = void>({
  path,
  token,
}: {
  path: string;
  token?: string;
}) => {
  return send<T>({ method: "DELETE", path, token });
};

// Budgets
export const budgetsPath = "/budgets";

export const getBudgets = ({ token }: { token?: string }) =>
  get<Budget[]>({ token, path: budgetsPath });

export const getBudget = ({ token, id }: { token?: string; id: string }) =>
  get<Budget>({ token, path: `${budgetsPath}/${id}` });

export const createBudget = ({
  token,
  data,
}: {
  token?: string;
  data: UpdateBudgetRequest;
}) => post<Budget>({ data, token, path: `${budgetsPath}` });

export const updateBudget = ({
  token,
  data,
  id,
}: {
  token?: string;
  data: UpdateBudgetRequest;
  id: string;
}) => put<Budget>({ data, token, path: `${budgetsPath}/${id}` });

export const deleteBudget = ({ token, id }: { token?: string; id: string }) =>
  del({ token, path: `${budgetsPath}/${id}` });

export const getCurrencies = ({ token }: { token?: string }) =>
  get<string[]>({ token, path: "/currencies" });

//
// Expenses
export const getBudgetExpenses = ({
  token,
  budgetId,
}: {
  token?: string;
  budgetId: string;
}) => get<Expense[]>({ token, path: `${budgetsPath}/${budgetId}/expenses` });

export const createExpense = ({
  token,
  budgetId,
  data,
}: {
  token?: string;
  budgetId: string;
  data: CreateExpenseRequest;
}) =>
  post<Expense, CreateExpenseRequest>({
    token,
    data,
    path: `${budgetsPath}/${budgetId}/expenses`,
  });

export const updateExpense = ({
  token,
  budgetId,
  expenseId,
  data,
}: {
  token?: string;
  budgetId: string;
  expenseId: string;
  data: CreateExpenseRequest;
}) =>
  put<Expense, CreateExpenseRequest>({
    token,
    data,
    path: `${budgetsPath}/${budgetId}/expenses/${expenseId}`,
  });

export const deleteExpense = ({
  token,
  budgetId,
  expenseId,
}: {
  token?: string;
  budgetId: string;
  expenseId: string;
}) => del({ token, path: `${budgetsPath}/${budgetId}/expenses/${expenseId}` });

// Invitations
export const getInvitation = ({
  token,
  invitationId,
}: {
  token?: string;
  invitationId: string;
}) => get<Invitation>({ token, path: `/invite/${invitationId}` });

export const acceptInvitation = ({
  token,
  invitationId,
}: {
  token?: string;
  invitationId: string;
}) => post<Invitation>({ data: {}, token, path: `/invite/${invitationId}` });

export const createInvitation = ({
  token,
  budgetId,
}: {
  token?: string;
  budgetId: string;
}) =>
  post<Invitation>({
    data: {},
    token,
    path: `${budgetsPath}/${budgetId}/invite`,
  });
