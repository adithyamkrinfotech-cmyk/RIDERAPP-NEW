// profileService.js — local mock data for Profile, Personal Information, and Support & FAQ

export const PROFILE_MOCK = {
  riderName: 'Rider Name',
  partnerId: 'Partner ID: AB000000',
  status: 'Active',
  rating: '4.5',
  cities: ['San Francisco', 'New York', 'Chicago', 'Austin', 'Seattle'],
};

export const FAQ_MOCK = [
  {
    id: 'faq-1',
    question: 'How do I complete my verification?',
    answer:
      'Go to Profile > Identity & Documentation, upload a clear photo of your government ID and driver’s license, and wait for approval.',
  },
  {
    id: 'faq-2',
    question: 'When will I receive my earnings?',
    answer:
      "Your earnings and payout status are available in the Earnings section. Actual payout timing depends on the platform's payout schedule and bank processing.",
  },
  {
    id: 'faq-3',
    question: 'What if a customer is unavailable?',
    answer:
      'Try calling or messaging the customer from the Drop-off screen. If there is no response, follow the in-app delivery instructions or contact Support.',
  },
  {
    id: 'faq-4',
    question: 'What if I have an issue with an order?',
    answer:
      'Tap Contact Support below or use the in-delivery help option so our team can assist you immediately.',
  },
  {
    id: 'faq-5',
    question: 'How do I complete my verification?',
    answer:
      'Ensure all personal, vehicle, and bank details are submitted in your Profile section.',
  },
  {
    id: 'faq-6',
    question: 'When will I receive my earnings?',
    answer:
      "Your earnings and payout status are available in the Earnings section. Actual payout timing depends on the platform's payout schedule and bank processing.",
  },
];

export const getRiderProfile = async () => PROFILE_MOCK;

export const updatePersonalDetails = async details => {
  return { ...details, updated: true };
};

export const updateVehicleDetails = async details => {
  return { ...details, updated: true };
};

export const updateBankAccount = async details => {
  return { ...details, updated: true };
};

export const getProfile = async () => {
  throw new Error('profileService.getProfile not implemented');
};

export const updateProfile = async () => {
  throw new Error('profileService.updateProfile not implemented');
};
