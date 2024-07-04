import { ActivityIndicator, ImageBackground, StyleSheet, View } from 'react-native';
import React from 'react';
import { color, fontFamilyAbel } from '../../../theme';
import { Header, RNButton, RNCard, RNInput, RNText } from '../../../components';
import BigHeart from '../../../assets/images/big_heart.png';
import useContactForm from '../hooks/useContactForm';

export const ContactUs = () => {
  const {
    name,
    mobileNumber,
    email,
    message,
    handleEmail,
    handleMessage,
    handleMobile,
    handleName,
    isLoading,
    handleSubmit,
    errorMessage,
    errorMessages,
  } = useContactForm();
  return (
    <View style={styles.container}>
      <Header />
      <ImageBackground source={BigHeart} style={styles.imageStyle}>
        <RNCard>
          <RNText size={30} style={styles.textStyleHeader}>
            Contact Us
          </RNText>
          <View style={styles.margin10}>
            <RNInput
              placeholder="Name"
              value={name}
              onChangeText={handleName}
              errorMessage={
                name === '' && errorMessage
                  ? errorMessage
                  : errorMessages.nameError
              }
            />
            <RNInput
              placeholder="Mobile"
              value={mobileNumber}
              maxLength={10}
              onChangeText={handleMobile}
              errorMessage={
                mobileNumber === '' && errorMessage
                  ? errorMessage
                  : errorMessages.mobileNumber
              }
            />
            <RNInput
              placeholder="Email"
              value={email}
              onChangeText={handleEmail}
              errorMessage={
                email === '' && errorMessage
                  ? errorMessage
                  : errorMessages.emailError
              }
            />
            <RNInput
              placeholder="Message"
              value={message}
              onChangeText={handleMessage}
              errorMessage={
                message === '' && errorMessage
                  ? errorMessage
                  : errorMessages.messageError
              }
            />
            <View style={styles.buttonContainer}>
              <RNButton onPress={handleSubmit}>
                {isLoading == true ?(
                  <ActivityIndicator size={25} color={color.bgColor} />
                ):(
                "Submit"
                )}
              </RNButton>
            </View>
          </View>
        </RNCard>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
  imageStyle: {
    height: '96%',
    backgroundColor: color.bgColor,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  textStyleHeader: {
    textAlign: 'center',
    fontFamily: fontFamilyAbel[400],
    color: color.dotColor,
    paddingVertical: 10,
  },
  margin10: {
    marginHorizontal: 10,
  },
  buttonContainer: {
    marginBottom: 20,
    alignItems: 'center',
  },
});
