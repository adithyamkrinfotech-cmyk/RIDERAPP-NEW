// Input validation helpers

export const isValidPhoneNumber = phone => {
  if (!phone) {
    return false;
  }
  return String(phone).trim().length > 0;
};

export const isValidOTP = otp => {
  if (!otp) {
    return false;
  }
  return String(otp).trim().length > 0;
};

export const isNonEmptyString = value => {
  return typeof value === 'string' && value.trim().length > 0;
};

export const isValidPhone = isValidPhoneNumber;
