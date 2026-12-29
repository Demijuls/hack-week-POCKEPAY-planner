export const formatMoney = (amount: number, currency = "EUR") =>
  new Intl.NumberFormat(undefined, { style: "currency", currency }).format(
    amount,
  );
