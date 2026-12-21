export const isValidPhone = (phone) => {
  return Boolean(phone && phone.trim().length > 0);
};

export const isValidOTP = (otp) => {
  return Boolean(otp && otp.trim().length > 0);
};
