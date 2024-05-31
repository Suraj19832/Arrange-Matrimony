/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useEffect, useState } from 'react';
import type {PropsWithChildren} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

import {
  Colors,
  DebugInstructions,
  Header,
  LearnMoreLinks,
  ReloadInstructions,
} from 'react-native/Libraries/NewAppScreen';
import { WithSplashScreen } from './SplashScreen';
import { color } from './src/theme';
import { LoginWithOtp, LoginWithPass } from './src/featuers';
import { AppIntro } from './src/featuers/Onboarding/AppIntro/pages';
import { NavigationContainer } from '@react-navigation/native';
import { StackNavigation } from './src/navigation/StackNavigation';


function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };
  const [isAppReady, setIsAppReady] = useState(false);

  useEffect(() => {
      setIsAppReady(true);
  }, []);

  return (
    <WithSplashScreen isAppReady={isAppReady}>
     <SafeAreaView
      style={styles.safeArea}
     >
     <NavigationContainer>
       {/* <LoginWithPass/> */}
    {/* <LoginWithOtp/> */}
    {/* <AppIntro/> */}
    <StackNavigation/>
     </NavigationContainer>
    </SafeAreaView>
    </WithSplashScreen>
  );
}

const styles = StyleSheet.create({
   safeArea:{
    flex:1,
    backgroundColor:color.bgColor
   }
});

export default App;
