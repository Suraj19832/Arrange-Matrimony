import { Image, ImageBackground, StyleSheet, View } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';

import { RNText } from '../../../components';
import { color, fontFamilyPoppins } from '../../../theme';
import { Icon } from '@rneui/themed';
import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
  useDrawerStatus,
} from '@react-navigation/drawer';
import Logo from '../../../assets/icons/logo.png';
import LogoBg from '../../../assets/images/logo_bg.png';
import { useNavigation } from '@react-navigation/native';
import { LogoutModal } from '../components/LogoutModal';
import { clearUserData } from '../../../utils/utils';
import { AppContext } from '../../../config/AppContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DrawerItems = [
  {
    id: 1,
    icon: require('../../../assets/icons/profile_icon.png'),
    title: 'My Account',
    screenName: 'MyProfilePage',
  },
  {
    id: 2,
    icon: require('../../../assets/icons/suggestion_icon.png'),
    title: 'Suggestion',
    screenName: 'SuggestionPage'
  },
  {
    id: 3,
    icon: require('../../../assets/icons/you_like_someone_icon.png'),
    title: 'You Like Someone',
    screenName: 'YouLikeSomeone',
  },
  {
    id: 4,
    icon: require('../../../assets/icons/someone_like_you_icon.png'),
    title: 'Someone Like You',
    screenName: 'SomeoneLikeYouPage'
  },
  {
    id: 5,
    icon: require('../../../assets/icons/office_tag_icon.png'),
    title: 'Office Tag ',
    screenName: 'OfficeTagPage',
  },
  {
    id: 6,
    icon: require('../../../assets/icons/short_list_icon.png'),
    title: 'Short List',
    screenName: 'ShortListPage'
  },
  {
    id: 7,
    icon: require('../../../assets/icons/pay_now_icon.png'),
    title: 'Pay Now',
    screenName: 'PlanPage',
  },
  {
    id: 8,
    icon: require('../../../assets/icons/profile_statement_icon.png'),
    title: 'Profile Statement',
    screenName: 'ProfileStatement',
  },
  {
    id: 9,
    icon: require('../../../assets/icons/profile_off_icon.png'),
    title: 'Profile Off Request',
    screenName: 'ProfileRequest',
  },
  {
    id: 10,
    icon: require('../../../assets/icons/contact_us_icon.png'),
    title: 'Contact Us',
    screenName: 'ContactUs',
  },
  {
    id: 11,
    icon: require('../../../assets/icons/logout_icon.png'),
    title: 'Log Out',
    screenName: 'Logout',
  },
];

export const DrawerView = props => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const isDrawerOpen = useDrawerStatus() === 'open';
  const navigation = useNavigation();
  const [showLogoutModal, setLogoutModal] = useState(false);
  const [pressed, setPressed] = useState(-1);
  const { setIsLoggedIn } = useContext(AppContext);


  const handlePressNo = () => {
    setLogoutModal(false);
    setPressed(0);
  };
  const handleLogout = () => {
    setLogoutModal(false);
    clearUserData("token");
    clearUserData("marital_status");
    clearUserData("gender");
    setIsLoggedIn(false);
    // navigation.navigate('AppIntroSlider');
    setPressed(1);
  };
  useEffect(() => {
    if (!isDrawerOpen) {
      setSelectedIndex(0);
    }
  }, [isDrawerOpen]);
  return (
    <DrawerContentScrollView
      {...props}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 100 }}>
      <View
        style={{
          backgroundColor: color.iconBG,
          alignItems: 'center',
          paddingVertical: 16,
          borderTopRightRadius: 20,
        }}
        tintColor={color.iconBG}
      // source={LogoBg}
      >
        <Image source={Logo} />
      </View>
      {DrawerItems.map((item, index) => {
        const focused = index === selectedIndex;
        return (
          <DrawerItem
            onPress={() => {
              if (item.screenName === 'Logout') {
                setLogoutModal(true);
                setSelectedIndex(index);
                return;
              }else if(item.screenName === 'MyProfilePage'){
                AsyncStorage.setItem("label","drawerTab")
              }
              navigation.navigate(item.screenName, { screenName: item.screenName });
              setSelectedIndex(index);
            }}
            key={item.id}
            label={item.title}
            labelStyle={[
              styles.labelStyle,
              { color: focused ? color.yellow : color.bgColor },
            ]}
            style={styles.borderWidth}
            icon={() => (
              <Image
                source={item.icon}
                tintColor={focused ? color.yellow : color.bgColor}
              />
            )}
          />
        );
      })}
      <LogoutModal
        visible={showLogoutModal}
        onClose={handlePressNo}
        onLogout={handleLogout}
      />
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  innerContainer: {
    flex: 1,
    backgroundColor: color.dotColor,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
  },
  labelStyle: {
    fontFamily: fontFamilyPoppins[500],
    fontSize: 14,
    color: color.yellow,
  },
  borderWidth: {
    borderBottomWidth: 0.5,
    borderBottomColor: color.redColor,
  },
});
