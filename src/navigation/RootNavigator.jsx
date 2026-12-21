import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthNavigator from './AuthNavigator';
import RegistrationNavigator from './RegistrationNavigator';
import MainTabNavigator from './MainTabNavigator';
import DeliveryNavigator from './DeliveryNavigator';
import { defaultScreenOptions } from './navigationConfig';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={defaultScreenOptions}>
        <Stack.Screen name="Auth" component={AuthNavigator} />
        <Stack.Screen name="Registration" component={RegistrationNavigator} />
        <Stack.Screen name="Main" component={MainTabNavigator} />
        <Stack.Screen name="Delivery" component={DeliveryNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
