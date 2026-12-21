import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../features/dashboard/screens/DashboardScreen';
import EarningsScreen from '../features/earnings/screens/EarningsScreen';
import DeliveryHistoryScreen from '../features/history/screens/DeliveryHistoryScreen';
import ProfileScreen from '../features/profile/screens/ProfileScreen';
import SupportFAQScreen from '../features/support/screens/SupportFAQScreen';
import { ROUTES, defaultTabScreenOptions } from './navigationConfig';

const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName={ROUTES.DASHBOARD}
      screenOptions={{
        ...defaultTabScreenOptions,
        tabBarStyle: { display: 'none' },
      }}
    >
      <Tab.Screen name={ROUTES.DASHBOARD_TAB} component={DashboardScreen} />
      <Tab.Screen name={ROUTES.EARNINGS_TAB} component={EarningsScreen} />
      <Tab.Screen
        name={ROUTES.HISTORY_TAB}
        component={DeliveryHistoryScreen}
      />
      <Tab.Screen name={ROUTES.PROFILE_TAB} component={ProfileScreen} />
      <Tab.Screen name={ROUTES.SUPPORT_TAB} component={SupportFAQScreen} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
