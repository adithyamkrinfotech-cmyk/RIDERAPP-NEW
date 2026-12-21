// deliveryService.js — Figma design tokens and local mock data for the Rider Delivery Module

export const DELIVERY_COLORS = {
  coral: '#FF5A3C',
  coralDark: '#F04E32',
  coralLight: '#FF7557',
  coralSoft: '#FCD5CB',
  coralTint: '#FFE9E3',
  peachBg: '#FFF0E6',
  peachHeader: '#FFF1E8',
  white: '#FFFFFF',
  offWhite: '#F7F7F8',
  cardBorder: '#E9E9EC',
  textPrimary: '#1A1A1A',
  textSecondary: '#5E626B',
  textMuted: '#8B909A',
  greenOnline: '#139A5B',
  mintBg: '#D8F8EA',
  mintText: '#0F8A5F',
  amber: '#C77700',
  redHigh: '#C92A2A',
  disabledBg: '#EDEDEF',
  disabledText: '#6E727A',
  mapBg: '#F2F3F4',
  mapRoad: '#FFFFFF',
  mapPark: '#E2EBE8',
  mapWater: '#D6E6EB',
};

export const DELIVERY_MOCK = {
  orderNumber: '#0000',
  restaurantName: 'Starbucks',
  restaurantAddress: '2140 mission St',
  pickupStepLabel: 'PICKUP • STEP 1 OF 2',
  pickupEta: '4 min',
  pickupDistance: '0.8 mi',
  pickupEstAfter: '10 min est.',
  prepStatus: 'Order is being prepared • Ready in about 6 min',
  customerName: 'Jordan M.',
  customerAddress: '418 Elizabeth St. Apt 3B',
  customerStreet: '418 Elizabeth St.',
  customerApt: '3b- 3rd floor',
  gateCode: '1937#',
  dropOffStepLabel: 'DROP OFF • STEP 2 OF 2',
  dropOffEta: '11 min',
  dropOffDistance: '3.4 mi',
  preferences: ['Leave at door', "Don't ring bell"],
  shortNote:
    'Gate code 1937#. Building on the left, take the elevator to the 3rd floor....',
  fullNote:
    "Gate code 1937#. Building on the left, take the elevator to the 3rd floor. Please don't ring, baby is sleeping. Thanks!",
  items: [
    { id: '1', name: 'Iced Tall', checked: true },
    { id: '2', name: 'Iced Venti', checked: false },
    { id: '3', name: 'Iced Grande', checked: false },
  ],
  expectedOtp: '1234',
  deliveredTime: '2:14 PM',
  pay: {
    basePay: 3.25,
    peakPay: 1.5,
    customerTip: 5.0,
    total: 9.75,
  },
  todayStats: {
    todayEarnings: '$52.25',
    deliveries: '5',
    onlineTime: '2h 40m',
  },
};

export const getActiveDelivery = async () => {
  return DELIVERY_MOCK;
};

export const confirmPickup = async orderNumber => {
  return { orderNumber, status: 'picked_up' };
};

export const updateDeliveryStatus = async () => {
  throw new Error('deliveryService.updateDeliveryStatus not implemented');
};

export const submitProofOfDelivery = async proof => {
  return { ...proof, status: 'verified' };
};

export const completeDelivery = async orderNumber => {
  return { orderNumber, status: 'completed', timestamp: DELIVERY_MOCK.deliveredTime };
};
