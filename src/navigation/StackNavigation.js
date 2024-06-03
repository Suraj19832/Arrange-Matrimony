import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {
  Register,
  AppIntro,
  LoginWithPass,
  LoginWithOtp,
  OtpVerify,
  OtpVerifiedPage,
  Dashboard,
} from '../features';
import {DrawerNavigation} from './DrawerNavigation';
import {StatusBar, View} from 'react-native';
import {color} from '../theme';

const Stack = createStackNavigator();
export const StackNavigation = () => {
  return (
    <View style={{flex: 1}}>
      <StatusBar backgroundColor={color.bgColor} barStyle={'dark-content'} />
      <Stack.Navigator
        initialRouteName="AppIntroSlider"
        screenOptions={{headerShown: false}}>
        <Stack.Screen name="AppIntroSlider" component={AppIntro} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="LoginWithPassword" component={LoginWithPass} />
        <Stack.Screen name="LoginWithOtp" component={LoginWithOtp} />
        <Stack.Screen name="OtpVerify" component={OtpVerify} />
        <Stack.Screen name="OtpVerifiedPage" component={OtpVerifiedPage} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="DrawerNavigation" component={DrawerNavigation} />
      </Stack.Navigator>
    </View>
  );
};
