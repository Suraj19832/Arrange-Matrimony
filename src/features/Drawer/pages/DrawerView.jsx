import {Image, ImageBackground, StyleSheet, View} from 'react-native';
import React, {useState} from 'react';

import {RNText} from '../../../components';
import {color, fontFamilyPoppins} from '../../../theme';
import {Icon} from '@rneui/themed';
import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import Logo from '../../../assets/icons/logo.png';
import LogoBg from '../../../assets/images/logo_bg.png';
const DrawerItems = [
  {id: 1, icon: 'account', title: 'My Account'},
  {id: 2, icon: 'suggestion', title: 'Suggestion'},
  {id: 3, icon: 'like_someone', title: 'You Like Someone'},
  {id: 4, icon: 'like_you', title: 'Someone Like You'},
  {id: 5, icon: 'office_tag', title: 'Office Tag '},
  {id: 6, icon: 'short_list', title: 'Short List'},
  {id: 7, icon: 'pay_now', title: 'Pay Now'},
  {id: 8, icon: 'profile_statement', title: 'Profile Statement'},
  {id: 9, icon: 'off_request', title: 'Profile Off Request'},
  {id: 10, icon: 'contact_us', title: 'Contact Us'},
  {id: 11, icon: 'log_out', title: 'Log Out'},
];

export const DrawerView = props => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <DrawerContentScrollView {...props} showsVerticalScrollIndicator={false}>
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
            key={item.id}
            label={item.title}
            labelStyle={[
              styles.labelStyle,
              {color: focused ? color.yellow : color.bgColor},
            ]}
            style={styles.borderWidth}
            icon={() => (
              <Icon
                name="close"
                color={focused ? color.yellow : color.bgColor}
              />
            )}
          />
        );
      })}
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
