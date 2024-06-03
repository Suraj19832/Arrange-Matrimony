/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useEffect, useState} from 'react';

import {SafeAreaView, StyleSheet} from 'react-native';

import {WithSplashScreen} from './SplashScreen';
import {color} from './src/theme';

import {NavigationContainer} from '@react-navigation/native';
import {StackNavigation} from './src/navigation/StackNavigation';

function App() {
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
    setIsAppReady(true);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <WithSplashScreen isAppReady={isAppReady}>
        <NavigationContainer>
          <StackNavigation />
        </NavigationContainer>
      </WithSplashScreen>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
});

export default App;
