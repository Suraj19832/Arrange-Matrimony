import {ScrollView, StyleSheet, View} from 'react-native';
import {RNButton, RNCard, RNInput, RNText} from '../../../../components';
import {
  color,
  fontFamilyAbel,
  fontFamilyPoppins,
  fontFamilyRob,
} from '../../../../theme';
import {Icon, Image} from '@rneui/themed';
import {useState} from 'react';
import WeddingIcon from '../../../../assets/images/wedding_image.png';
import {useNavigation} from '@react-navigation/native';

export const LoginWithOtp = () => {
  const [isShowPassword, setIsShowPassword] = useState(true);
  const navigation = useNavigation();
  const handleNavigateToRegister = () => {
    navigation.navigate('Register');
  };
  return (
    <View style={style.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            marginHorizontal: 12,
            paddingVertical: 10,
            marginTop: '14%',
          }}>
          <View style={{alignItems: 'center'}}>
            <Image
              source={WeddingIcon}
              style={{width: 170, height: 170, alignItems: 'center'}}
            />
          </View>
          <RNCard>
            <RNText
              style={{
                color: color.redColor,
                fontWeight: fontFamilyAbel[400],
                fontSize: 30,
                textAlign: 'center',
                marginTop: 10,
                paddingVertical: 10,
              }}>
              Login
            </RNText>
            <View style={{}}>
              <RNInput
                label="Mobile"
                placeholder="Mobile"
                keyboardType="phone-pad"
                containerStyle={{paddingHorizontal: 14}}
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginHorizontal: 20,
                marginLeft: 20,
                paddingBottom: 20,
              }}>
              <RNButton>Sign In</RNButton>
            </View>
          </RNCard>
        </View>
        <View style={{alignItems: 'center', marginTop: '20%'}}>
          <RNText
            style={{
              fontFamily: fontFamilyPoppins[500],
              color: color.textColorSecondary,
              marginBottom: 14,
            }}>
            Or use Your Social Media
          </RNText>
          <Icon
            type="entypo"
            name="facebook-with-circle"
            size={30}
            color={color.redColor}
          />
          <View style={{flexDirection: 'row', marginVertical: 10}}>
            <RNText
              style={{
                fontFamily: fontFamilyPoppins[500],
                color: color.textColorSecondary,
              }}>
              New user?{'  '}
            </RNText>
            <RNText
              onPress={handleNavigateToRegister}
              style={{
                fontFamily: fontFamilyPoppins[600],
                color: color.redColor,
              }}>
              Register
            </RNText>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
});
