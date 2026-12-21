import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import VerificationHubScreen from '../features/registration/screens/VerificationHubScreen';
import VerificationStatusScreen from '../features/registration/screens/VerificationStatusScreen';
import PersonalInformationScreen from '../features/registration/screens/PersonalInformationScreen';
import PersonalDocumentsScreen from '../features/registration/screens/PersonalDocumentsScreen';
import VehicleRegistrationScreen from '../features/registration/screens/VehicleRegistrationScreen';
import BankDetailsScreen from '../features/registration/screens/BankDetailsScreen';
import ApplicationPendingScreen from '../features/registration/screens/ApplicationPendingScreen';
import ApplicationRejectedScreen from '../features/registration/screens/ApplicationRejectedScreen';
import { ROUTES, defaultStackScreenOptions } from './navigationConfig';

const Stack = createNativeStackNavigator();

const RegistrationNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.VERIFICATION_HUB}
      screenOptions={defaultStackScreenOptions}>
      <Stack.Screen
        name={ROUTES.VERIFICATION_HUB}
        component={VerificationHubScreen}
      />
      <Stack.Screen
        name={ROUTES.VERIFICATION_STATUS}
        component={VerificationStatusScreen}
      />
      <Stack.Screen
        name={ROUTES.PERSONAL_INFORMATION}
        component={PersonalInformationScreen}
      />
      <Stack.Screen
        name={ROUTES.PERSONAL_DOCUMENTS}
        component={PersonalDocumentsScreen}
      />
      <Stack.Screen
        name={ROUTES.VEHICLE_REGISTRATION}
        component={VehicleRegistrationScreen}
      />
      <Stack.Screen name={ROUTES.BANK_DETAILS} component={BankDetailsScreen} />
      <Stack.Screen
        name={ROUTES.APPLICATION_PENDING}
        component={ApplicationPendingScreen}
      />
      <Stack.Screen
        name={ROUTES.APPLICATION_REJECTED}
        component={ApplicationRejectedScreen}
      />
    </Stack.Navigator>
  );
};

export default RegistrationNavigator;
