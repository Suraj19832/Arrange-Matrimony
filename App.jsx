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
import {readData} from './src/utils/utils';
import {AppContextProvider} from './src/config/AppContext';
import Toast from 'react-native-toast-message';
import ErrorBoundary from 'react-native-error-boundary';

function App() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [login, setLogin] = useState('');

  // Custom fallback UI component
  const ErrorFallback = ({error, resetError}) => (
    <View style={styles.errorContainer}>
      <Text style={styles.errorText}>Something went wrong!</Text>
      <Text style={styles.errorText}>{error.toString()}</Text>
      <Button title="Try Again" onPress={resetError} />
    </View>
  );

  useEffect(() => {
    readDataAsyc();
  }, []);

  const readDataAsyc = async () => {
    let token = await readData('token');
    if (token) {
      setLogin(true);
    } else {
      setLogin(false);
    }
  };

  useEffect(() => {
    setIsAppReady(true);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <WithSplashScreen isAppReady={isAppReady}>
          <AppContextProvider loggedIn={login}>
            <NavigationContainer>
              <StackNavigation />
              <Toast />
            </NavigationContainer>
          </AppContextProvider>
        </WithSplashScreen>
      </ErrorBoundary>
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
