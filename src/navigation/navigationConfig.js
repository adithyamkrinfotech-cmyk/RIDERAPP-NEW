export const ROUTES = {
  // Root routes
  SPLASH: 'Splash',
  ONBOARDING: 'Onboarding',
  AUTH: 'Auth',
  REGISTRATION: 'Registration',
  MAIN_TABS: 'MainTabs',
  DELIVERY: 'Delivery',

  // Auth routes
  WELCOME: 'Welcome',
  LOGIN: 'Login',
  VERIFY_OTP: 'VerifyOTP',

  // Registration routes
  PERSONAL_INFORMATION: 'PersonalInformation',
  PERSONAL_DOCUMENTS: 'PersonalDocuments',
  VEHICLE_REGISTRATION: 'VehicleRegistration',
  BANK_DETAILS: 'BankDetails',
  APPLICATION_PENDING: 'ApplicationPending',
  APPLICATION_REJECTED: 'ApplicationRejected',

  // Main tab routes
  DASHBOARD: 'Dashboard',
  EARNINGS: 'Earnings',
  DELIVERY_HISTORY: 'DeliveryHistory',
  PROFILE: 'Profile',
  SUPPORT: 'Support',

  // Delivery workflow routes
  NEW_DELIVERY_OFFER: 'NewDeliveryOffer',
  OFFER_DETAILS: 'OfferDetails',
  PICKUP: 'Pickup',
  PICKUP_CONFIRMATION: 'PickupConfirmation',
  DROP_OFF: 'DropOff',
  DELIVERY_INSTRUCTIONS: 'DeliveryInstructions',
  PROOF_OF_DELIVERY: 'ProofOfDelivery',
  DELIVERY_COMPLETE: 'DeliveryComplete',
};

export const defaultStackScreenOptions = {
  headerShown: false,
};

export const defaultTabScreenOptions = {
  headerShown: false,
};
