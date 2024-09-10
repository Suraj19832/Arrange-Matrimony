import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Icon} from '@rneui/themed';
import {color, fontFamilyAbel} from '../../../theme';
import {useNavigation} from '@react-navigation/native';
import {RNText} from '../../../components';
import BgImage from '../../../assets/images/header_bg.png';

export const PlanHeader = () => {
  const navigation = useNavigation();
  return (
    <ImageBackground source={BgImage} style={{height: 60}}>
      <View style={styles.headerContainer}>
        <View style={{flex: 0.1,marginLeft:10}}>
          <Icon
            name="chevron-left"
            color={color.bgColor}
            size={28}
            onPress={() => navigation.goBack()}
          />
        </View>
        <View style={{alignSelf: 'center', justifyContent: 'center', flex: 2}}>
          <RNText
            size={30}
            style={{
              fontFamily: fontFamilyAbel[400],
              color: color.bgColor,
              //   flex: 1,
              textAlign: 'center',
            }}>
            Our Plan
          </RNText>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
});
