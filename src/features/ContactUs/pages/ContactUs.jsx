import { ActivityIndicator, Dimensions, FlatList, ImageBackground, Linking, ScrollView, StyleSheet, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color, fontFamilyAbel } from '../../../theme';
import { Header, RNButton, RNCard, RNInput, RNText } from '../../../components';
import BigHeart from '../../../assets/images/big_heart.png';
import useContactForm from '../hooks/useContactForm';
import mainApi from '../../../utils/MainApi';
import { Text } from 'react-native';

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

  const [address, setAddress] = useState([]);
  useEffect(() => {
    mainApi.contactDetails()
      .then((res) => {
        setAddress(res?.data);
      })
      .catch((err) => {
        console.log(err);
      })
  }, [])

  const handleCall = (phoneNumber) => {
    Linking.openURL(`tel:${phoneNumber}`)
  }

  return (
    <ScrollView style={{
      flex: 1
    }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Header />
        {/* <ImageBackground source={BigHeart} style={styles.imageStyle}> */}
        <View style={{
          backgroundColor: color.dotColor
        }}>
          <View style={{
            marginTop: 15
          }}>
            {address?.map((item) => {
              return (
                <View style={{
                  backgroundColor: color.bgColor,
                  width: "90%",
                  marginLeft: "5%",
                  padding: 10,
                  marginBottom: 15,
                  borderRadius: 5
                }}>
                  <Text style={{
                    fontSize: 20,
                    fontFamily: fontFamilyAbel[600],
                  }}>{item?.office}</Text>
                  <Text style={{
                    fontSize: 16,
                    fontFamily: fontFamilyAbel[400],
                  }}>{item?.address}</Text>
                  {item?.mobile && (
                    <Text
                      onPress={() => {
                        handleCall(item?.mobile)
                      }}
                      style={{
                        fontSize: 16,
                        fontFamily: fontFamilyAbel[400],
                      }}>Mobile - {item?.mobile}</Text>
                  )}
                  {item?.missed_call && (
                    <Text
                      onPress={() => {
                        handleCall(item?.missed_call)
                      }}
                      style={{
                        fontSize: 16,
                        fontFamily: fontFamilyAbel[400],
                      }}>Missed Call No - {item?.missed_call}</Text>
                  )}
                </View>
              )
            })}
          </View>
          <View style={{
            marginBottom: 20
          }}>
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
                    {isLoading == true ? (
                      <ActivityIndicator size={25} color={color.bgColor} />
                    ) : (
                      "Submit"
                    )}
                  </RNButton>
                </View>
              </View>
            </RNCard>
          </View>
        </View>
        {/* </ImageBackground> */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
    // height: Dimensions.get("window").height * 1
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
