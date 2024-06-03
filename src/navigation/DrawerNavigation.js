import {createDrawerNavigator} from '@react-navigation/drawer';
import React from 'react';
import BottomNavigation from './BottomNavigation';
import {ImageBackground, StyleSheet, View} from 'react-native';
import {Icon, Text} from '@rneui/themed';
import BgImage from '../assets/images/header_bg.png';
import {RNText} from '../components';
import {color, fontFamilyDamion} from '../theme';
import {useNavigation} from '@react-navigation/native';
const DrawerStack = createDrawerNavigator();

function DrawerView() {
  return (
    <View>
      <Text>Drawer View</Text>
    </View>
  );
}

function DrawerHeader({navigation}) {
  return (
    <ImageBackground width={'100%'} source={BgImage} style={{}}>
      <View style={styles.headerContainer}>
        <Icon
          name="menu"
          size={24}
          color={color.bgColor}
          onPress={() => navigation.openDrawer()}
        />
        <RNText
          size={24}
          style={{
            fontFamily: fontFamilyDamion[400],
            color: color.yellowSecondary,
          }}>
          Arrange Matrimony
        </RNText>
        {/* <Icon
          type="material-community"
          name="bell-ring"
          size={24}
          color={color.bgColor}
        /> */}
        <View style={styles.iconContainer}>
          <Icon
            type="material-community"
            name="bell-ring"
            size={28}
            color="white"
          />
          <View style={styles.dot} />
        </View>
      </View>
    </ImageBackground>
  );
}
// Drawer code
export const DrawerNavigation = () => {
  return (
    <DrawerStack.Navigator
      screenOptions={{header: props => <DrawerHeader {...props} />}}
      drawerContent={props => <DrawerView {...props} />}>
      <DrawerStack.Screen
        name="BottomNavigation"
        component={BottomNavigation}
      />
    </DrawerStack.Navigator>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    paddingVertical: 4,
    alignItems: 'center',
  },
  iconContainer: {
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    // Adjust the position as needed
    right: 4, // Adjust the position as needed
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: color.notification,
  },
});
