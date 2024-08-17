import {
  ActivityIndicator,
  BackHandler,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {
  Header,
  RNButton,
  RNCard,
  RNInput,
  RNText,
} from '../../../../components';
import {
  color,
  fontFamilyAbel,
  fontFamilyPoppins,
  fontFamilyRob,
} from '../../../../theme';
import {Icon, Image} from '@rneui/themed';
import {useState} from 'react';
import WeddingAmico from '../../../../assets/images/wedding_amico.png';
import useRegistration from '../hooks/useRegistration';
import {AppDimensions} from '../../../../utils/AppDimensions';
import {Loader} from '../../../../components/Loader/Loader';

export const Register = () => {
  const [isShowPassword, setIsShowPassword] = useState(true);
  const {
    mobile,
    email,
    firstName,
    handleEmail,
    isLoading,
    isDisabledButton,
    handleFirstName,
    handleLastName,
    handleMobileNumber,
    handlePassword,
    lastName,
    password,
    handleNext,
    handleNavigateToSignIn,
    validationError,
  } = useRegistration();

  return (
    <View style={style.container}>
      <Header />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            marginHorizontal: 12,
            marginTop: '4%',
          }}>
          <View style={{alignItems: 'center'}}>
            <Image
              source={WeddingAmico}
              style={{width: 170, height: 170, alignItems: 'center'}}
            />
            <RNText style={{fontFamily: fontFamilyAbel[400], fontSize: 20}}>
              Lets’s Get Started!
            </RNText>
            <RNText
              style={{fontSize: 12, marginBottom: AppDimensions.boxHeight08}}>
              Create Your Account
            </RNText>
          </View>

          <RNCard>
            <RNText
              style={{
                color: color.redColor,
                fontWeight: fontFamilyAbel[400],
                fontSize: 30,
                textAlign: 'center',
                marginTop: AppDimensions.boxHeight10,
                paddingVertical: AppDimensions.boxHeight08,
              }}>
              Register
            </RNText>
            <View style={{}}>
              <RNInput
                label="First Name"
                // placeholder="First Name"
                value={firstName}
                onChangeText={handleFirstName}
                containerStyle={{paddingHorizontal: 14}}
                errorMessage={validationError?.firstName}
              />
              <RNInput
                label="Last Name"
                // placeholder="Last Name"
                value={lastName}
                onChangeText={handleLastName}
                containerStyle={{paddingHorizontal: 14}}
                errorMessage={validationError?.lastName}
              />
              <RNInput
                label="Mobile"
                // placeholder="Mobile"
                value={mobile}
                onChangeText={handleMobileNumber}
                keyboardType="phone-pad"
                containerStyle={{paddingHorizontal: 14}}
                errorMessage={validationError?.mobile}
              />
              <RNInput
                label="Email"
                // placeholder="Email"
                value={email}
                onChangeText={handleEmail}
                containerStyle={{paddingHorizontal: 14}}
                errorMessage={validationError?.email}
              />
              <RNInput
                label="Password"
                // placeholder="Password"
                value={password}
                onChangeText={handlePassword}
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
                errorMessage={validationError?.password}
              />
            </View>
            <View
              style={{
                alignItems: 'center',
                marginHorizontal: 20,
                marginLeft: 20,
                paddingBottom: 20,
              }}>
              <RNButton disabled={isDisabledButton} onPress={handleNext}>
                {isLoading == true ? (
                  <ActivityIndicator size={25} color={color.bgColor} />
                ) : (
                  // "Loading..."
                  'Next'
                )}
              </RNButton>
            </View>
          </RNCard>
        </View>
        <View style={{alignItems: 'center', marginTop: 20}}>
          <View style={{flexDirection: 'row', marginVertical: 10}}>
            <RNText
              style={{
                fontFamily: fontFamilyPoppins[400],
                color: color.textColorSecondary,
              }}>
              Already have an account?{'  '}
            </RNText>
            <RNText
              onPress={handleNavigateToSignIn}
              style={{
                fontFamily: fontFamilyPoppins[600],
                color: color.redColor,
              }}>
              Sign In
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
