import {StyleSheet, Text, View} from 'react-native';
import React, { useContext } from 'react';
import {color, fontFamilyAbel} from '../../../../theme';
import {RNButton, RNText} from '../../../../components';
import {useNavigation} from '@react-navigation/native';
import { AppContext } from '../../../../config/AppContext';

export const OtpVerifiedPage = () => {
  const navigation = useNavigation();
  const { setIsLoggedIn } = useContext(AppContext);

  return (
    <View style={styles.container}>
      <RNText
        size={30}
        style={{fontFamily: fontFamilyAbel[400], color: color.redColor}}>
        Verified
      </RNText>
      <RNText
        style={{
          color: color.grey,
          marginTop: 10,
          maxWidth: '80%',
          textAlign: 'center',
        }}>
        Your account has been verified successfully
      </RNText>

      <RNButton
        mainContainerStyle={{marginTop: 20}}
        onPress={() => {
          setIsLoggedIn(true);
          // navigation.navigate('BottomNavigation')
        }}>
        Done
      </RNButton>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
