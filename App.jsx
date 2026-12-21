/**
 * RiderApp Entry Point
 * @format
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigator from './src/navigation/RootNavigator';
import { ROUTES } from './src/navigation/navigationConfig';

function App() {
  return (
    <SafeAreaProvider>
      <RootNavigator initialRouteName={ROUTES.MAIN_TABS} />
    </SafeAreaProvider>
  );
}

export default App;
