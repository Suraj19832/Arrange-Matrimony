import { createStackNavigator } from '@react-navigation/stack';
import React, { useContext, useEffect, useState } from 'react';
import {
  Register,
  AppIntro,
  LoginWithPass,
  LoginWithOtp,
  OtpVerify,
  OtpVerifiedPage,
  Dashboard,
  SuccessStoriesPage,
  NotificationPage,
  MyProfilePage,
  PlanPage,
  ProfileStatement,
  ContactUs,
  YouLikeSomeonePage,
} from '../features';
import { DrawerNavigation } from './DrawerNavigation';
import { StatusBar, View } from 'react-native';
import { color } from '../theme';
import BottomNavigation from './BottomNavigation';
import { SomeoneLikeYouPage } from '../features/SomeoneLikeYou';
import { ProfileDetailsPage } from '../features/ProfileDetails';
import { SuggestionPage } from '../features/Suggestion';
import { ShortListPage } from '../features/ShortList';
import { SearchPage } from '../features/Search';
import { SearchResultPage } from '../features/SearchResult';
import { readData } from '../utils/utils';
import { AppContext } from '../config/AppContext';
import { UserOption } from '../features/Onboarding/AppIntro/components/UserOption';
import FullScreenImage from '../components/FullImage/FullImage';
import Payment from '../features/OurPlan/pages/payment';
import { OfficeTagPage } from '../features/OfficeTag';
import { ProfileRequest } from '../features/ProfileRequest';

const Stack = createStackNavigator();
// export const StackNavigation = () => {
//   return (
//     <View style={{flex: 1}}>
//       <StatusBar backgroundColor={color.bgColor} barStyle={'dark-content'} />
//       <Stack.Navigator
//         initialRouteName="AppIntroSlider"
//         screenOptions={{headerShown: false}}>
//         <Stack.Screen name="AppIntroSlider" component={AppIntro} />
//         <Stack.Screen name="Register" component={Register} />
//         <Stack.Screen name="LoginWithPassword" component={LoginWithPass} />
//         <Stack.Screen name="LoginWithOtp" component={LoginWithOtp} />
//         <Stack.Screen name="OtpVerify" component={OtpVerify} />
//         <Stack.Screen name="OtpVerifiedPage" component={OtpVerifiedPage} />
//         <Stack.Screen name="Dashboard" component={Dashboard} />
//         <Stack.Screen name="DrawerNavigation" component={DrawerNavigation} />
//         <Stack.Screen name="BottomNavigation" component={BottomNavigation} />
//         <Stack.Screen name="SuccessStories" component={SuccessStoriesPage} />
//         <Stack.Screen name="NotificationPage" component={NotificationPage} />
//         <Stack.Screen name="MyProfilePage" component={MyProfilePage} />
//         <Stack.Screen name="PlanPage" component={PlanPage} />
//         <Stack.Screen name="ProfileStatement" component={ProfileStatement} />
//         <Stack.Screen name="ContactUs" component={ContactUs} />
//         <Stack.Screen name="YouLikeSomeone" component={YouLikeSomeonePage} />
//         <Stack.Screen name="SomeoneLikeYouPage" component={SomeoneLikeYouPage} />
//         <Stack.Screen name="ProfileDetailsPage" component={ProfileDetailsPage} />
//         <Stack.Screen name="SuggestionPage" component={SuggestionPage} />
//         <Stack.Screen name="ShortListPage" component={ShortListPage} />
//         <Stack.Screen name="SearchPage" component={SearchPage} />
//         <Stack.Screen name="SearchResultPage" component={SearchResultPage} />
//       </Stack.Navigator>
//     </View>
//   );
// };

const LoginStack = () => (
  <Stack.Navigator initialRouteName="UserOption" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="AppIntroSlider" component={AppIntro} />
    <Stack.Screen name="UserOption" component={UserOption} />
    <Stack.Screen name="Register" component={Register} />
    <Stack.Screen name="LoginWithPassword" component={LoginWithPass} />
    <Stack.Screen name="LoginWithOtp" component={LoginWithOtp} />
    <Stack.Screen name="OtpVerify" component={OtpVerify} />
    <Stack.Screen name="OtpVerifiedPage" component={OtpVerifiedPage} />
  </Stack.Navigator>
);

const MainStack = () => (
  <Stack.Navigator initialRouteName="BottomNavigation" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Dashboard" component={Dashboard} />
    <Stack.Screen name="DrawerNavigation" component={DrawerNavigation} />
    <Stack.Screen name="BottomNavigation" component={BottomNavigation} />
    <Stack.Screen name="Payment" component={Payment} />
    <Stack.Screen name="NotificationPage" component={NotificationPage} />
    <Stack.Screen name="MyProfilePage" component={MyProfilePage} />
    <Stack.Screen name="PlanPage" component={PlanPage} />
    <Stack.Screen name="ProfileStatement" component={ProfileStatement} />
    <Stack.Screen name="ContactUs" component={ContactUs} />
    <Stack.Screen name="YouLikeSomeone" component={YouLikeSomeonePage} />
    <Stack.Screen name="SomeoneLikeYouPage" component={SomeoneLikeYouPage} />
    <Stack.Screen name="ProfileDetailsPage" component={ProfileDetailsPage} />
    <Stack.Screen name="SuggestionPage" component={SuggestionPage} />
    <Stack.Screen name="ShortListPage" component={ShortListPage} />
    <Stack.Screen name="SearchPage" component={SearchPage} />
    <Stack.Screen name="SearchResultPage" component={SearchResultPage} />
    <Stack.Screen name="FullScreenImage" component={FullScreenImage} />
    <Stack.Screen name="OfficeTagPage" component={OfficeTagPage} />
    <Stack.Screen name="ProfileRequest" component={ProfileRequest} />  
  </Stack.Navigator>
);


export const StackNavigation = () => {
  const [token, setToken] = useState("");
  const { isLoggedIn } = useContext(AppContext);
  useEffect(() => {
    readDataAsyc();
  }, [])

  const readDataAsyc = async () => {
    let token = await readData("token");
    setToken(token)
  }

  return (
    <View style={{ flex: 1 }}>
      <StatusBar backgroundColor={color.bgColor} barStyle={'dark-content'} />
      {isLoggedIn ? <MainStack /> : <LoginStack />}
    </View>
  );
};