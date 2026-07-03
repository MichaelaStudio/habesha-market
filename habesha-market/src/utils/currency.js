export const formatCurrency = (amount, currency = "ETB") => {
  if (amount === null || amount === undefined) return "";

  return new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency: currency
  }).format(amount);
};