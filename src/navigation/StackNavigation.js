import {createStackNavigator} from '@react-navigation/stack';
import {View} from 'react-native';
import {Register, AppIntro, LoginWithPass, LoginWithOtp} from '../featuers';

const Stack = createStackNavigator();
export const StackNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="AppIntroSlider"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="AppIntroSlider" component={AppIntro} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="LoginWithPassword" component={LoginWithPass} />
      <Stack.Screen name="LoginWithOtp" component={LoginWithOtp} />
    </Stack.Navigator>
  );
};
