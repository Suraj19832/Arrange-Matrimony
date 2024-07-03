import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import OtpVerifyImage from '../../../../assets/images/otp_verify.png';
import { Image } from '@rneui/themed';
import { color, fontFamilyAbel, fontFamilyRob } from '../../../../theme';
import { Header, RNButton, RNText } from '../../../../components';
import useLoginWithOtpVerify from '../hooks/useLoginWithOtpVerify';
import { CodeField, Cursor } from 'react-native-confirmation-code-field';
import { Loader } from '../../../../components/Loader/Loader';
export const OtpVerify = ({ route }) => {
  const data = route.params;
  console.log(data, "<===================DATAAAAAAAAAAAAAAA");
  const {
    codeFieldRef,
    CELL_COUNT,
    otpValue,
    setValue,
    handleVerifyOtp,
    getCellOnLayoutHandler,
    props,
    isLoading,
    isLoadingResend,
    HandleResendOtp
  } = useLoginWithOtpVerify(data);

  const [timer, setTimer] = useState(60); // Timer in seconds
  const [showResend, setShowResend] = useState(false);

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(timer => timer - 1);
      }, 1000);
    } else {
      clearInterval(interval);
      setShowResend(true);
    }
    // Clean up interval on component unmount
    return () => clearInterval(interval);
  }, [timer]);

  const handleResend = () => {
    setTimer(60); // Reset timer
    setShowResend(false); // Hide resend button
    HandleResendOtp(); // Call your resend OTP logic
  };



  return (
    <View style={styles.container}>
      <Header />
      {isLoadingResend == true ? (
        <Loader />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.innerContainer}>
            <Image source={OtpVerifyImage} style={{ height: 150, width: 145 }} />
            <RNText
              style={{
                fontFamily: fontFamilyAbel[400],
                fontSize: 30,
                color: color.redColor,
                marginVertical: 20,
              }}>
              OTP Verification
            </RNText>
            <View style={{ maxWidth: '70%' }}>
              <RNText
                fontWeight={400}
                size={12}
                style={{ color: color.textTertiaryColor }}>
                Please Enter Verification code sent to your{' '}
              </RNText>
              <RNText
                fontWeight={600}
                size={12}
                style={{
                  color: color.textTertiaryColor,
                  textAlign: 'center',
                  // paddingTop: 10,
                }}>
                Mobile +91 {data?.data?.mobile || data?.mobile}
              </RNText>
            </View>
            <CodeField
              ref={codeFieldRef}
              {...props}
              // Use `caretHidden={false}` when users can't paste a text value, because context menu doesn't appear
              value={otpValue}
              onChangeText={setValue}
              cellCount={CELL_COUNT}
              rootStyle={styles.codeFieldRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              autoComplete={Platform.select({
                android: 'sms-otp',
                default: 'one-time-code',
              })}
              testID="my-code-input"
              renderCell={({ index, symbol, isFocused }) => (
                <RNText
                  key={index}
                  style={[
                    styles.cell,
                    isFocused && styles.focusCell,
                    symbol && styles.symbolCell,
                  ]}
                  onLayout={getCellOnLayoutHandler(index)}>
                  {symbol || (isFocused ? <Cursor /> : null)}
                </RNText>
              )}
            />
            {/* <RNText
              fontWeight={700}
              size={14}
              style={{ marginVertical: 20, color: color.dotColor }}
              onPress={HandleResendOtp}
            >
              Resend OTP
            </RNText> */}
            {showResend ? (
              <RNText
                fontWeight={700}
                size={14}
                style={{ marginVertical: 20, color: color.dotColor }}
                onPress={handleResend}>
                Resend OTP
              </RNText>
            ) : (
              <RNText
                fontWeight={700}
                size={14}
                style={{ marginVertical: 20, color: color.dotColor }}>
                Resend OTP in {timer} seconds
              </RNText>
            )}
            <View style={{ marginBottom: 10 }}>
              <RNButton
                disabled={otpValue === '' || otpValue.length < 4}
                onPress={handleVerifyOtp}>
                {isLoading == true ? (
                  <ActivityIndicator size={25} color={color.bgColor} />
                  // "Loading..."
                ) : (
                  "Verify"
                )}

              </RNButton>
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
  innerContainer: {
    flex: 1,
    alignItems: 'center',
  },
  root: { flex: 1, padding: 20 },

  codeFieldRoot: { marginTop: 20 },
  cell: {
    width: 35,
    height: 35,
    lineHeight: 26,
    fontSize: 20,
    borderWidth: 1,
    borderRadius: 10,
    fontFamily: fontFamilyRob[500],
    borderColor: color.dotColor,
    marginHorizontal: 5,
    textAlign: 'center',
    padding: 4,
  },
  focusCell: {
    borderColor: color.dotColor,
    backgroundColor: color.dotColor,
    elevation: 4,
  },
  symbolCell: {
    borderColor: color.dotColor,
    backgroundColor: color.dotColor,
    color: color.bgColor,
    elevation: 4,
  },
});
