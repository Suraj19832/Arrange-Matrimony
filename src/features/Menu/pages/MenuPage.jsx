import { BackHandler, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { MenuComponent } from '../components';
import { color } from '../../../theme';
import { Header } from '../../../components';
import AboutUs from '../../../assets/icons/about_icon.png';
import StoryIcon from '../../../assets/icons/story_icon.png';
import FreeRegistrationIcon from '../../../assets/icons/registration_icon.png';
import TnCIcon from '../../../assets/icons/t&c_icon.png';
import PPIcon from '../../../assets/icons/policy_icon.png';
import ShippingPolicyIcon from '../../../assets/icons/ship_policy_icon.png';
import RefundIcon from '../../../assets/icons/dollar_icon.png';
import { useNavigation } from '@react-navigation/native';
export const MenuPage = () => {
  const navigation = useNavigation();
  useEffect(() => {
    const backAction = () => {
      navigation.navigate('DrawerNavigation');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [navigation]);

  const HandleBack = () => {
    navigation.navigate('DrawerNavigation');
  }

  return (
    <View style={styles.container}>
      <Header title={'Menu'}
        isBorderLine
        onPress={HandleBack}
      />
      <ScrollView
        showsVerticalScrollIndicator
        contentContainerStyle={{ paddingBottom: 100, marginTop: 10 }}>
        <MenuComponent title="Home"
          onPress={() => navigation.navigate('DrawerNavigation')}
        />
        <MenuComponent title="About Us" iconUri={AboutUs} />
        <MenuComponent
          title="Success Stories"
          iconUri={StoryIcon}
          onPress={() => navigation.navigate('SuccessStories')}
        />
        <MenuComponent
          title="Free Registration"
          iconUri={FreeRegistrationIcon}
        />
        <MenuComponent title="Terms & Conditions" iconUri={TnCIcon} />
        <MenuComponent title="Privacy Policy" iconUri={PPIcon} />
        <MenuComponent title="Shipping Policy" iconUri={ShippingPolicyIcon} />
        <MenuComponent title="Refund?/Cancellation" iconUri={RefundIcon} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: color.bgColor },
});
