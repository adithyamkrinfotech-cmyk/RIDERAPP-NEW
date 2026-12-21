import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../features/onboarding/screens/SplashScreen';
import OnboardingScreen from '../features/onboarding/screens/OnboardingScreen';
import AuthNavigator from './AuthNavigator';
import RegistrationNavigator from './RegistrationNavigator';
import MainTabNavigator from './MainTabNavigator';
import DeliveryNavigator from './DeliveryNavigator';
import PaymentHistoryScreen from '../features/earnings/screens/PaymentHistoryScreen';
import PersonalDetailsScreen from '../features/profile/screens/PersonalDetailsScreen';
import VehicleDetailsScreen from '../features/profile/screens/VehicleDetailsScreen';
import BankAccountScreen from '../features/profile/screens/BankAccountScreen';
import { ROUTES, defaultStackScreenOptions } from './navigationConfig';

const Stack = createNativeStackNavigator();

const RootNavigator = ({ initialRouteName = ROUTES.SPLASH }) => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initialRouteName}
        screenOptions={defaultStackScreenOptions}>
        <Stack.Screen name={ROUTES.SPLASH} component={SplashScreen} />
        <Stack.Screen name={ROUTES.ONBOARDING} component={OnboardingScreen} />
        <Stack.Screen name={ROUTES.AUTH} component={AuthNavigator} />
        <Stack.Screen
          name={ROUTES.REGISTRATION}
          component={RegistrationNavigator}
        />
        <Stack.Screen name={ROUTES.MAIN_TABS} component={MainTabNavigator} />
        <Stack.Screen name={ROUTES.MAIN} component={MainTabNavigator} />
        <Stack.Screen name={ROUTES.DELIVERY} component={DeliveryNavigator} />
        <Stack.Screen
          name="PaymentHistory"
          component={PaymentHistoryScreen}
        />
        <Stack.Screen
          name="PersonalDetails"
          component={PersonalDetailsScreen}
        />
        <Stack.Screen
          name="VehicleDetails"
          component={VehicleDetailsScreen}
        />
        <Stack.Screen name="BankAccount" component={BankAccountScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
