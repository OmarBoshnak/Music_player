/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import MainNavigation from './src/MainNavigation/MainNavigation.tsx';
import RNBootSplash from 'react-native-bootsplash';
import { useCallback } from 'react';
import { useSetupTrackPlayer } from './src/hooks/useSetupTrackPlayer.tsx';
import { useLogTrackPlayerState } from './src/hooks/useLogTrackPlayerState.tsx';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { store } from './src/redux/store.ts';

const App = () => {
  const handleTrackPlayerLoaded = useCallback(() => {
    RNBootSplash.hide({ fade: true });
  }, []);

  useSetupTrackPlayer({
    onload: handleTrackPlayerLoaded,
  });

  useLogTrackPlayerState();

  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer>
          <MainNavigation />
        </NavigationContainer>
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;
