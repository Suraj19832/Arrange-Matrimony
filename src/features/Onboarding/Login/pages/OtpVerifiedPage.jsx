import {StyleSheet, Image, View, Dimensions} from 'react-native';
import React, {useContext} from 'react';
import {color, fontFamilyAbel} from '../../../../theme';
import {RNButton, RNText} from '../../../../components';
import {useNavigation, useRoute} from '@react-navigation/native';
import {AppContext} from '../../../../config/AppContext';
import URL from '../../../../assets/images/confirm.png';
export const OtpVerifiedPage = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {direction} = route.params ?? {};
  console.log(direction);
  const {setIsLoggedIn} = useContext(AppContext);

  return (
    <View style={styles.container}>
      <Image
        style={{
          width: Dimensions.get('window').width * 0.8,
          height: Dimensions.get('window').height * 0.5,
          objectFit: 'contain',
        }}
        // source={{
        //     uri: "https://i.pinimg.com/originals/5f/24/26/5f242686e1b2ca9677023947ce4edd2a.gif"
        // }}
        source={URL}
        // source={
        //   require()
        // }
      />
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
          if (direction === 'registration') {
            navigation.reset({
              index: 0,
              routes: [{name: 'LoginWithPassword'}],
            });
          } else {
            setIsLoggedIn(true);
            // navigation.reset({
            //   index: 0,
            //   routes: [{ name: 'BottomNavigation' }],
            // });
          }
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
