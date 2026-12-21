export const formatCurrency = (amount) => {
  return String(amount ?? 0);
};

export const formatDate = (date) => {
  return date ? String(date) : '';
};
