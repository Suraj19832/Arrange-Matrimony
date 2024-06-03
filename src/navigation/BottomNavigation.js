import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {color} from '../theme';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {Dashboard} from '../features';
const BottomStack = createBottomTabNavigator();
const BottomNavigation = () => {
  return (
    <BottomStack.Navigator
      initialRouteName="Home"
      screenOptions={{
        activeTintColor: color.red,
        keyboardHidesTabBar: true,
        tabBarShowLabel: false,
        headerShown: false,

        tabBarStyle: {
          position: 'absolute',
          bottom: 30,
          marginHorizontal: 10,
          borderRadius: 10,
          minHeight: 66,
          elevation: 2,
          shadowColor: color.redTertiary,
          backgroundColor: color.redTertiary,
        },
      }}>
      <BottomStack.Screen
        name="Search"
        component={BottomScreenOne}
        options={{
          tabBarIcon: ({focused}) => (
            <HeartIcon name="magnify" focused={focused} />
          ),
        }}
      />
      <BottomStack.Screen
        name="Documents"
        component={BottomScreenTwo}
        options={{
          tabBarIcon: ({focused}) => (
            <HeartIcon name="file-document-outline" focused={focused} />
          ),
        }}
      />
      <BottomStack.Screen
        name="Home"
        component={Dashboard}
        options={{
          tabBarIcon: ({focused}) => (
            <HeartIcon name="home" focused={focused} />
          ),
        }}
      />
      <BottomStack.Screen
        name="Profile"
        component={BottomScreenTwo}
        options={{
          tabBarIcon: ({focused}) => (
            <HeartIcon name="account" focused={focused} />
          ),
        }}
      />
      <BottomStack.Screen
        name="Apps"
        component={BottomScreenTwo}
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
      {name == 'home' ? (
        <FontAwesome5
          name="home"
          size={24}
          color={focused ? color.yellow : color.bgColor}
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
