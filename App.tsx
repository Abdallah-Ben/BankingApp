/**
 * BankingV3 App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { enableScreens } from 'react-native-screens';
import TabNavigator from './src/navigation/TabNavigator';
import { NetworkProvider } from './src/context/NetworkContext';
import OfflineRibbon from './src/components/OfflineRibbon';

// Disable native screens to avoid unimplemented native component errors
// when the native module isn't linked in the current build.
enableScreens(false);

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <NetworkProvider>
        <NavigationContainer>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <OfflineRibbon />
          <TabNavigator />
        </NavigationContainer>
      </NetworkProvider>
    </SafeAreaProvider>
  );
}

export default App;
