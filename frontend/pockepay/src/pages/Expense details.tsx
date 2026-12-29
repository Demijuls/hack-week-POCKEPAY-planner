export const ExpenseDetails = () => {
  const visible =
    filter === "mine"
      ? expenses.filter((e) => e.shares.some((s) => s.userId === userId))
      : expenses;
};
