// earningsService.js — local mock data for Earnings & Payment History screens

export const EARNINGS_COLORS = {
  bg: '#FFF1E8',
  coral: '#FF5949',
  white: '#FFFFFF',
  textPrimary: '#222222',
  textSecondary: '#777777',
  border: '#EAEAEA',
  paidGreen: '#2BBF8A',
  paidBg: '#D8F8EA',
  paidText: '#0F8A5F',
  processingYellow: '#FFC857',
  processingBg: '#FFF3D6',
  processingText: '#B7791F',
  failedPink: '#F4A1B5',
  failedBg: '#FADCE4',
  failedText: '#B83254',
  negativeRed: '#C92A2A',
};

export const EARNINGS_MOCK = {
  balance: '00.00',
  totalEarned: '00.00',
  filters: ['Today', 'Past Week', 'Past Month', 'Custom'],
  chartPoints: [
    { day: 'Mon', value: 65 },
    { day: 'Tue', value: 75 },
    { day: 'Wed', value: 68 },
    { day: 'Thu', value: 145, highlight: '$00.00' },
    { day: 'Fri', value: 82 },
    { day: 'Sat', value: 84 },
  ],
  nextPayout: {
    date: 'Date',
    amount: '$00.00',
    bank: 'Bank Name **** 5423',
  },
  recentActivity: {
    deliveryPay: '$00.00',
    deliveriesCount: '(0 Deliveries)',
    incentivePay: '$00.00',
    adjustments: '-$00.00',
    totalCredited: '$00.00',
  },
  bankDetails: {
    bankName: 'Bank Name ******5423',
    status: 'Verified',
  },
};

export const PAYMENT_SUMMARY_MOCK = [
  { key: 'Paid', amount: '$ 00.00', count: '0 transactions', type: 'paid' },
  {
    key: 'Processing',
    amount: '$ 00.00',
    count: '0 transactions',
    type: 'processing',
  },
  { key: 'Failed', amount: '$ 00.00', count: '0 transactions', type: 'failed' },
];

export const PAYMENT_TRANSACTIONS_MOCK = [
  {
    id: 'tx-1',
    status: 'Paid',
    amount: '$ 00.00',
    payoutId: '#A000000000',
    initiated: '01 Apr, 2026, 10:30 AM',
    dateLabel: 'Credited',
    dateValue: '02 Apr, 2026, 11:00 AM',
    bankAcc: 'Bank Name **** 5423',
  },
  {
    id: 'tx-2',
    status: 'Processing',
    amount: '$ 00.00',
    payoutId: '#A000000000',
    initiated: '01 Apr, 2026, 10:30 AM',
    dateLabel: 'Expected',
    dateValue: '02 Apr, 2026, 11:00 AM',
    bankAcc: 'Bank Name **** 5423',
  },
  {
    id: 'tx-3',
    status: 'Failed',
    amount: '$ 00.00',
    payoutId: '#A000000000',
    initiated: '01 Apr, 2026, 10:30 AM',
    dateLabel: 'Reason',
    dateValue: 'Bank Server Down',
    isErrorReason: true,
    bankAcc: 'Bank Name **** 5423',
  },
  {
    id: 'tx-4',
    status: 'Paid',
    amount: '$ 00.00',
    payoutId: '#A000000000',
    initiated: '01 Apr, 2026, 10:30 AM',
    dateLabel: 'Credited',
    dateValue: '02 Apr, 2026, 11:00 AM',
    bankAcc: 'Bank Name **** 5423',
  },
];

export const getEarningsSummary = async () => EARNINGS_MOCK;

export const getPaymentHistory = async () => PAYMENT_TRANSACTIONS_MOCK;
