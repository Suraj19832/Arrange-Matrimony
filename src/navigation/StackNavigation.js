import {createStackNavigator} from '@react-navigation/stack';
import {View} from 'react-native';
import {AppIntro} from '../featuers/Onboarding/AppIntro/pages';

const Stack = createStackNavigator();
export const StackNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="AppIntroSlider"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="AppIntroSlider" component={AppIntro} />
    </Stack.Navigator>
  );
};
