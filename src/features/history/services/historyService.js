// historyService.js — local mock data for Delivery History screen

export const DELIVERY_HISTORY_MOCK = {
  totalDeliveries: '00',
  totalEarnings: '$ 00.00',
  sections: [
    {
      id: 'sec-1',
      date: '1st Apr, Wed',
      items: [
        {
          id: 'del-1',
          restaurant: 'Burger King',
          brand: 'burgerking',
          address: 'Restaurant Address',
          orderId: 'Order #BK458762',
          earning: '$ 00.00',
        },
        {
          id: 'del-2',
          restaurant: 'Dominos',
          brand: 'dominos',
          address: 'Restaurant Address',
          orderId: 'Order #BK458762',
          earning: '$ 00.00',
        },
      ],
    },
    {
      id: 'sec-2',
      date: '1st Apr, Wed',
      items: [
        {
          id: 'del-3',
          restaurant: 'McDonald’s',
          brand: 'mcdonalds',
          address: 'Restaurant Address',
          orderId: 'Order #BK458762',
          earning: '$ 00.00',
        },
        {
          id: 'del-4',
          restaurant: 'Subway',
          brand: 'subway',
          address: 'Restaurant Address',
          orderId: 'Order #BK458762',
          earning: '$ 00.00',
        },
        {
          id: 'del-5',
          restaurant: 'Starbucks',
          brand: 'starbucks',
          address: 'Restaurant Address',
          orderId: 'Order #BK458762',
          earning: '$ 00.00',
        },
        {
          id: 'del-6',
          restaurant: 'Subway',
          brand: 'subway',
          address: 'Restaurant Address',
          orderId: 'Order #BK458762',
          earning: '$ 00.00',
        },
      ],
    },
  ],
};

export const getDeliveryHistory = async () => DELIVERY_HISTORY_MOCK;
