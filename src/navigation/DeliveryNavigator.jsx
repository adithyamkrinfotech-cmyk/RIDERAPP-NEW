import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NewDeliveryOfferScreen from '../features/dashboard/screens/NewDeliveryOfferScreen';
import OfferDetailsScreen from '../features/dashboard/screens/OfferDetailsScreen';
import PickupScreen from '../features/delivery/screens/PickupScreen';
import PickupConfirmationScreen from '../features/delivery/screens/PickupConfirmationScreen';
import DropOffScreen from '../features/delivery/screens/DropOffScreen';
import DeliveryInstructionsScreen from '../features/delivery/screens/DeliveryInstructionsScreen';
import ProofOfDeliveryScreen from '../features/delivery/screens/ProofOfDeliveryScreen';
import DeliveryCompleteScreen from '../features/delivery/screens/DeliveryCompleteScreen';
import { ROUTES, defaultStackScreenOptions } from './navigationConfig';

const Stack = createNativeStackNavigator();

const DeliveryNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.NEW_DELIVERY_OFFER}
      screenOptions={defaultStackScreenOptions}>
      <Stack.Screen
        name={ROUTES.NEW_DELIVERY_OFFER}
        component={NewDeliveryOfferScreen}
      />
      <Stack.Screen
        name={ROUTES.OFFER_DETAILS}
        component={OfferDetailsScreen}
      />
      <Stack.Screen name={ROUTES.PICKUP} component={PickupScreen} />
      <Stack.Screen
        name={ROUTES.PICKUP_CONFIRMATION}
        component={PickupConfirmationScreen}
      />
      <Stack.Screen name={ROUTES.DROP_OFF} component={DropOffScreen} />
      <Stack.Screen
        name={ROUTES.DELIVERY_INSTRUCTIONS}
        component={DeliveryInstructionsScreen}
      />
      <Stack.Screen
        name={ROUTES.PROOF_OF_DELIVERY}
        component={ProofOfDeliveryScreen}
      />
      <Stack.Screen
        name={ROUTES.DELIVERY_COMPLETE}
        component={DeliveryCompleteScreen}
      />
    </Stack.Navigator>
  );
};

export default DeliveryNavigator;
