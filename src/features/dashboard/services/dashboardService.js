// dashboardService.js — local mock data and UI state helpers for Dashboard & Offers

export const DASHBOARD_MOCK = {
  riderName: 'Rider Name',
  primaryOffer: {
    id: 'offer-1',
    restaurantName: 'Starbucks',
    restaurantDisplayName: 'StarBucks',
    restaurantAddress: '2140 Mission St',
    pickupDistance: '0.8 mi away',
    pickupEta: '4 min',
    readyIn: 'Ready in about 8 min',
    customerName: 'Customer Name',
    customerShortName: 'Jordan M.',
    dropOffArea: 'Noe Valley',
    dropOffDistance: '3.4 mi after pickup',
    dropOffDistanceFromPickup: '3.4 mi from pickup',
    totalDistance: '4.2 mi total',
    totalDuration: '24 min',
    paymentType: 'Prepaid',
    basePay: 3.25,
    peakPay: 1.5,
    customerTip: 5.0,
    totalPay: 9.75,
    countdown: '02:30',
    itemsCount: 3,
    bagsCount: 1,
    foodCategory: 'Hot Food',
    proofRequired: 'Proof required: photo at drop off',
  },
  multipleOffers: [
    {
      id: 'offer-1',
      restaurantName: 'Starbucks',
      brandType: 'starbucks',
      demandLabel: 'High Demand',
      distance: '0.8 mi',
      duration: '10 min',
      itemsCount: 3,
      paymentType: 'Prepaid',
      totalPay: 9.75,
    },
    {
      id: 'offer-2',
      restaurantName: 'Burger King',
      brandType: 'burgerking',
      demandLabel: 'High Demand',
      distance: '0.8 mi',
      duration: '10 min',
      itemsCount: 3,
      paymentType: 'Prepaid',
      totalPay: 8.5,
    },
  ],
};

export const updateOnlineStatus = async isOnline => {
  return { isOnline };
};

export const getDashboardSummary = async () => {
  return DASHBOARD_MOCK;
};

export const acceptDeliveryOffer = async offerId => {
  return { offerId, status: 'accepted' };
};

export const declineDeliveryOffer = async offerId => {
  return { offerId, status: 'declined' };
};

export const toggleOnlineStatus = updateOnlineStatus;

export const getActiveOffers = async () => DASHBOARD_MOCK.multipleOffers;

export const acceptOffer = acceptDeliveryOffer;

export const declineOffer = declineDeliveryOffer;
