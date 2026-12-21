// Formatting helpers

export const formatCurrency = amount => {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return '0.00';
  }
  return Number(amount).toFixed(2);
};

export const formatDate = date => {
  if (!date) {
    return '';
  }
  return String(date);
};
