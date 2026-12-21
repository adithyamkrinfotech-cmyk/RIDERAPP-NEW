// PLACEHOLDER lists for dropdowns — replace with API/config data when available
export const VEHICLE_TYPES = [
  'Bike / Scooter',
  'Electric Scooter',
  'Bicycle',
];

export const INDIAN_STATES = [
  'Karnataka',
  'Maharashtra',
  'Tamil Nadu',
  'Kerala',
  'Delhi',
];

export const BANK_NAMES = [
  'State Bank of India',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
];

export const ACCOUNT_TYPES = ['Savings', 'Current'];

// MOCK verification status data for Screen 4 — replace with API response later
export const MOCK_VERIFICATION_STATUS = [
  {
    id: 'personalInfo',
    title: 'Personal Information',
    status: 'approved',
  },
  {
    id: 'personalDoc',
    title: 'Personal Document',
    status: 'approved',
  },
  {
    id: 'vehicle',
    title: 'Vehicle Registration',
    status: 'rejected',
    rejectionReason: 'Registration Certificate (RC) is not clear',
  },
  {
    id: 'bank',
    title: 'Bank Detail',
    status: 'pending',
  },
];
