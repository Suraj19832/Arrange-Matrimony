import {ActivityIndicator, BackHandler, ScrollView, StyleSheet, View} from 'react-native';
import {Header, RNButton, RNCard, RNInput, RNText} from '../../../../components';
import {
  color,
  fontFamilyAbel,
  fontFamilyPoppins,
  fontFamilyRob,
} from '../../../../theme';
import {Icon, Image} from '@rneui/themed';
import {useState} from 'react';
import WeddingIcon from '../../../../assets/images/wedding_image.png';
import useLoginWithPass from '../hooks/useLoginWithPass';

export const LoginWithPass = () => {
  const [isShowPassword, setIsShowPassword] = useState(true);
  const {
    mobileNumber,
    password,
    handleMobileInput,
    handlePasswordInput,
    handleLoginViaMobile,
    handleSignIn,
    handleNavigateToRegister,
    isLoading,
    validationError
  } = useLoginWithPass();

  return (
    <View style={style.container}>
      <Header />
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
                label="Mobile / Login ID"
                // placeholder="Mobile"
                value={mobileNumber}
                onChangeText={handleMobileInput}
                keyboardType="text"
                containerStyle={{paddingHorizontal: 14}}
                errorMessage={validationError?.mobileNumber}
              />
              <RNInput
                label="Password"
                // placeholder="Password"
                value={password}
                onChangeText={handlePasswordInput}
                errorMessage={validationError?.password}
                secureTextEntry={isShowPassword}
                containerStyle={{paddingHorizontal: 14}}
                rightIcon={
                  <Icon
                    type="material-community"
                    name={!isShowPassword ? 'eye' : 'eye-off'}
                    color={color.redColor}
                    onPress={() => setIsShowPassword(!isShowPassword)}
                  />
                }
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginHorizontal: 20,
                marginLeft: 20,
                paddingBottom: 20,
              }}>
              <RNText
                onPress={handleLoginViaMobile}
                style={{
                  color: color.redColor,
                  fontFamily: fontFamilyRob[700],
                  fontSize: 12,
                }}>
                Login Via Mobile
              </RNText>
              <RNButton onPress={handleSignIn}>
              {isLoading == true ? (
                  <ActivityIndicator size={25} color={color.bgColor} />
                  // "Loading..."
                ) : (
                  "Sign In"
                )}
                
                </RNButton>
            </View>
          </RNCard>
        </View>
        <View style={{alignItems: 'center', marginTop: 20}}>
          <RNText
            style={{
              fontFamily: fontFamilyPoppins[500],
              color: color.textColorSecondary,
              marginBottom: 14,
            }}>
            Or use Your Social Media
          </RNText>
          {/* <Icon
            type="entypo"
            name="facebook-with-circle"
            size={30}
            color={color.redColor}
          /> */}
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
