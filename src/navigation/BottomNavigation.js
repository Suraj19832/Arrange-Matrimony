import {View, Text, StyleSheet, Image} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {color} from '../theme';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {
  Dashboard,
  LatestStoriesPage,
  MyProfilePage,
  SuccessStoriesPage,
} from '../features';
import {DrawerNavigation} from './DrawerNavigation';
import {MenuPage} from '../features/Menu/pages';
import MenuIcon from '../assets/icons/menu_icon.png';
import ProfileIcon from '../assets/icons/profile_icon.png';
import StoryIcon from '../assets/icons/ss_story.png';
import {SearchPage} from '../features/Search';
import AsyncStorage from '@react-native-async-storage/async-storage';
const BottomStack = createBottomTabNavigator();
const BottomNavigation = () => {
  return (
    <BottomStack.Navigator
      initialRouteName="DrawerNavigation"
      screenOptions={{
        activeTintColor: color.red,
        keyboardHidesTabBar: true,
        tabBarShowLabel: false,
        headerShown: false,

        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          // marginHorizontal: 10,
          // borderRadius: 10,
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
          minHeight: 66,
          elevation: 2,
          shadowColor: color.redTertiary,
          backgroundColor: color.redTertiary,
        },
      }}>
      <BottomStack.Screen
        name="Search"
        component={SearchPage}
        options={{
          tabBarIcon: ({focused}) => (
            <HeartIcon name="magnify" focused={focused} />
          ),
        }}
      />
      <BottomStack.Screen
        name="Documents"
        component={LatestStoriesPage}
        options={{
          tabBarIcon: ({focused}) => (
            <HeartIcon name="file-document-outline" focused={focused} />
          ),
        }}
      />
      <BottomStack.Screen
        name="DrawerNavigation"
        component={DrawerNavigation}
        options={{
          tabBarIcon: ({focused}) => (
            <HeartIcon name="home" focused={focused} />
          ),
        }}
      />
      <BottomStack.Screen
        name="Profile"
        component={MyProfilePage}
        options={{
          tabBarIcon: ({focused}) => (
            <HeartIcon name="account" focused={focused} />
          ),
        }}
        listeners={{tabPress:e=>{
          AsyncStorage.setItem("label","bottomTab")
        }}}
      />
      <BottomStack.Screen
        name="Apps"
        component={SuccessStoriesPage}
        options={{
          tabBarIcon: ({focused}) => (
            <HeartIcon name="apps" focused={focused} />
          ),
        }}
      />
    </BottomStack.Navigator>
  );
};
function BottomScreenOne() {
  return (
    <View>
      <Text>BottomScreenOne</Text>
    </View>
  );
}
function BottomScreenTwo() {
  return (
    <View>
      <Text>BottomScreen2</Text>
    </View>
  );
}
const HeartIcon = ({name, focused}) => {
  return (
    <View style={styles.iconContainer}>
      {focused && (
        <View style={styles.heartBackground}>
          <MaterialCommunityIcons
            name="heart"
            size={58}
            color="white"
            // style={styles.heartBackground}
          />
        </View>
      )}
      {name === 'home' ? (
        <FontAwesome5
          name="home"
          size={24}
          color={focused ? color.yellow : color.bgColor}
        />
      ) : name === 'apps' ||
        name === 'account' ||
        name === 'file-document-outline' ? (
        <Image
          source={
            name === 'account'
              ? ProfileIcon
              : name === 'file-document-outline'
              ? StoryIcon
              : MenuIcon
          }
          style={{
            tintColor: focused ? color.yellow : color.bgColor,
            height: 24,
          }}
        />
      ) : (
        <MaterialCommunityIcons
          name={name}
          size={24}
          color={focused ? color.yellow : color.bgColor}
        />
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartBackground: {
    position: 'absolute',
    // top: -10,
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',

    // backgroundColor: 'white',
    borderRadius: 30,
    zIndex: -1,
  },
});
export default BottomNavigation;
