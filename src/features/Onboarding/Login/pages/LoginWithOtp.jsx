/* eslint-disable react-native/no-inline-styles */
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import React from 'react';
import { Header, RNButton, RNCard, RNInput, RNText } from '../../../../components';
import { color, fontFamilyAbel, fontFamilyPoppins, fontFamilyRob } from '../../../../theme';
import { Icon, Image } from '@rneui/themed';
import { useState } from 'react';
import WeddingIcon from '../../../../assets/images/wedding_image.png';
import useLoginWithOtp from '../hooks/useLoginWithOtp';
import auth from "@react-native-firebase/auth";


export const LoginWithOtp = () => {
  const {
    mobileNumber,
    handleNavigateToRegister,
    handleSignIn,
    handleMobileNumber,
    validationError,
    isLoading,
    handleLoginViaPassword
  } = useLoginWithOtp();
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
          <View style={{ alignItems: 'center' }}>
            <Image
              source={WeddingIcon}
              style={{ width: 170, height: 170, alignItems: 'center' }}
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
                // placeholder="Mobile"
                value={mobileNumber}
                onChangeText={handleMobileNumber}
                keyboardType="phone-pad"
                containerStyle={{ paddingHorizontal: 14 }}
                errorMessage={validationError?.mobileNumber}
                maxLength={10}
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
                onPress={handleLoginViaPassword}
                style={{
                  color: color.redColor,
                  fontFamily: fontFamilyRob[700],
                  fontSize: 12,
                }}>
                Login Via Password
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
            {/* <View
              style={{
                alignItems: 'center',
                marginLeft: 20,
                paddingBottom: 20,
              }}>
              <RNButton onPress={handleSignIn}>
              {isLoading == true ? (
                  <ActivityIndicator size={25} color={color.bgColor} />
                  // "Loading..."
                ) : (
                  "Sign In"
                )}
                </RNButton>
            </View> */}
          </RNCard>
        </View>
        <View style={{ alignItems: 'center', marginTop: '20%' }}>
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
          <View style={{ flexDirection: 'row', marginVertical: 10 }}>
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
