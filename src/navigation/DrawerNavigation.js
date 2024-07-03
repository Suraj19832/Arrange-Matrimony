import { createDrawerNavigator, useDrawerStatus } from '@react-navigation/drawer';
import React, { useEffect, useState } from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { Icon } from '@rneui/themed';
import BgImage from '../assets/images/header_bg.png';
import { RNText } from '../components';
import { color, fontFamilyDamion } from '../theme';
import { Dashboard, DrawerView } from '../features';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import mainApi from '../utils/MainApi';
const DrawerStack = createDrawerNavigator();

function DrawerHeader({
  navigation,
  setIsDrawerOpen,
  isDrawerOpen,
  isDrawerCloseButton,
  setIsDrawerCloseButton,
}) {
  const isDrawerOpenCall = useDrawerStatus() === 'open';

  useEffect(() => {
    if (isDrawerCloseButton === true) {
      navigation.closeDrawer();
      setIsDrawerCloseButton(false);
    }
    setIsDrawerOpen(isDrawerOpenCall);
  }, [
    isDrawerOpen,
    isDrawerCloseButton,
    isDrawerOpenCall,
    navigation,
    setIsDrawerOpen,
    setIsDrawerCloseButton,
  ], []);
  const [more, setMore] = useState(0);
  useEffect(() => {
    const focusListener = navigation.addListener("focus", () => {
      mainApi.notioficationCount()
      .then((res) => {
        if (res?.status) {
          setMore(res?.data?.unseen_count);
        }
      })
      .catch((err) => {
        console.log(err);
      })
    });
    return focusListener;
  }, [navigation]);

  return (
    <ImageBackground width={'100%'} source={BgImage} style={{}}>
      <View style={styles.headerContainer}>
        <Icon
          name="menu"
          size={24}
          color={color.bgColor}
          onPress={() => {
            navigation.openDrawer();
            setIsDrawerOpen(true);
          }}
        />
        <RNText
          size={24}
          style={{
            fontFamily: fontFamilyDamion[400],
            color: color.yellowSecondary,
          }}>
          Arrange Matrimony
        </RNText>
        <View style={[styles.iconContainer, { zIndex: isDrawerOpen ? -1 : 3 }]}>
          <Icon
            type="material-community"
            name="bell-ring"
            size={28}
            color="white"
            onPress={() => navigation.navigate('NotificationPage')}
          />
          {more > 0 ? (
            <View style={styles.dot} />
          ) : null}
        </View>
      </View>
    </ImageBackground>
  );
}
// Drawer code
export const DrawerNavigation = () => {
  const [isDrawerOpen, seIsDrawerOpen] = useState(false);
  const [isDrawerCloseButton, setIsDrawerCloseButton] = useState(false);
  const isFocused = useIsFocused();
  return (
    <View style={{ flex: 1 }}>
      {isDrawerOpen && (
        <View
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            zIndex: 1,
          }}>
          <Icon
            name="close"
            size={38}
            color={color.bgColor}
            onPress={() => {
              setIsDrawerCloseButton(true);
              seIsDrawerOpen(false);
            }}
          />
        </View>
      )}
      <DrawerStack.Navigator
        screenOptions={{
          drawerActiveTintColor: color.yellow,
          drawerInactiveTintColor: color.bgColor,
          overlayColor: 'rgba(0,0,0,0.8)',
          drawerHideStatusBarOnOpen: isFocused ? true : false,
          header: props => (
            <DrawerHeader
              {...props}
              setIsDrawerOpen={seIsDrawerOpen}
              isDrawerOpen={isDrawerOpen}
              isDrawerCloseButton={isDrawerCloseButton}
              setIsDrawerCloseButton={setIsDrawerCloseButton}
            />
          ),
          drawerStyle: {
            backgroundColor: color.dotColor,
            borderTopRightRadius: 18,
            borderBottomRightRadius: 18,
          },
        }}
        drawerContent={props => <DrawerView {...props} />}>
        <DrawerStack.Screen name="Home" component={Dashboard} />
      </DrawerStack.Navigator>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  iconContainer: {
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    right: 4,
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: color.yellowSecondary,
  },
});
