import { ActivityIndicator, Text, Dimensions, FlatList, Image, ImageBackground, Linking, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color, fontFamilyAbel, fontFamilyPoppins } from '../../../theme';
import { Header, RNButton, RNCard, RNInput, RNText } from '../../../components';
import BigHeart from '../../../assets/images/big_heart.png';
import useContactForm from '../hooks/useContactForm';
import mainApi from '../../../utils/MainApi';
import { launchImageLibrary } from 'react-native-image-picker';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { DateTimePicker, DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import moment from 'moment';


export const ProfileRequest = () => {
  const {
    customerId,
    brideGroomName,
    brideGroomFatherName,
    marraigeDate,
    marraigeCertificate,
    fromArrangeMatrimony,
    marraigeInvitation,
    marraigePhoto,
    narration,
    HandleYesNo,
    handleBrideGroomName,
    handleMarraigeDate,
    handleBrideGroomFatherName,
    handleSubmit,
    handleNarration,
    HandleSelectMarraigeCertificate,
    HandleSelectMarraigePhoto,
    HandleSelectMarraigeInvitation,
    errorMessage,
    isLoading,
    errorMessages,
  } = useContactForm();

  const [address, setAddress] = useState([]);
  // const [fromArrangeMatrimony, setFromArrangeMatrimony] = useState('yes');
  useEffect(() => {
    mainApi.contactDetails()
      .then((res) => {
        setAddress(res?.data);
      })
      .catch((err) => {
        console.log(err);
      })
  }, [])
  const [date, setDate] = useState(new Date());

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setDate(currentDate);
    handleMarraigeDate(moment(currentDate).format('YYYY-MM-DD')); // Pass the date as a string
  };

  return (
    <>
      <ScrollView style={{
        flex: 1
      }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <Header />
          <View style={{
            backgroundColor: color.dotColor
          }}>
            <View style={{
              marginVertical: 20
            }}>
              <RNCard>
                <RNText size={30} style={styles.textStyleHeader}>
                  Profile Off Request
                </RNText>
                <View style={styles.margin10}>
                  <RNInput
                    disabled
                    placeholder="Customer Id"
                    value={customerId}
                    errorMessage={
                      customerId === '' && errorMessage
                        ? errorMessage
                        : errorMessages.custIdError
                    }
                  />
                  <RNInput
                    placeholder="Bride/Groom Name"
                    value={brideGroomName}
                    onChangeText={handleBrideGroomName}
                    errorMessage={
                      brideGroomName === '' && errorMessage
                        ? errorMessage
                        : errorMessages.brodeGroomNameError
                    }
                  />
                  <RNInput
                    placeholder="Bride/Groom Father's Name"
                    value={brideGroomFatherName}
                    onChangeText={handleBrideGroomFatherName}
                    errorMessage={
                      brideGroomFatherName === '' && errorMessage
                        ? errorMessage
                        : errorMessages.brideGroomFatherName
                    }
                  />
                  <TouchableOpacity activeOpacity={1} onPress={() => {
                    DateTimePickerAndroid.open({
                      value: date,
                      onChange,
                      mode: "date",
                      is24Hour: true,
                    });
                  }}>
                    <RNInput
                      placeholder="Marriage Probable Date"
                      value={marraigeDate}
                      editable={false}
                      errorMessage={
                        marraigeDate === '' && errorMessage
                          ? errorMessage
                          : errorMessages.marraigeDateError
                      }
                    />
                  </TouchableOpacity>
                  <View style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: 10
                  }}>
                    <View style={{
                      width: "48%"
                    }}>
                      <RNText style={{ paddingHorizontal: 10 }}>Did you get this contact from Arrange Matrimony?</RNText>
                    </View>
                    <View style={{ width: "48%", flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{
                        flexDirection: "row",
                        marginRight: 10
                      }}>
                        <TouchableOpacity onPress={() => HandleYesNo('Y')}>
                          <FontAwesome
                            name={fromArrangeMatrimony == "Y" ? "circle" : "circle-o"}
                            size={24}
                            color={color.dotColor}
                          />
                        </TouchableOpacity>
                        <RNText style={{ marginLeft: 5 }}>Yes</RNText>
                      </View>
                      <View style={{
                        flexDirection: "row",
                      }}>
                        <TouchableOpacity onPress={() => HandleYesNo('N')}>
                          <FontAwesome
                            name={fromArrangeMatrimony == "N" ? "circle" : "circle-o"}
                            size={24}
                            color={color.dotColor}
                          />
                        </TouchableOpacity>
                        <RNText style={{ marginLeft: 5 }}>No</RNText>
                      </View>
                    </View>
                  </View>

                  <RNInput
                    placeholder="Narration"
                    value={narration}
                    onChangeText={handleNarration}
                    errorMessage={
                      narration === '' && errorMessage
                        ? errorMessage
                        : errorMessages.narrationError
                    }
                  />
                  <View style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: 10
                  }}>
                    <TouchableOpacity style={{
                      width: "48%"
                    }}>
                      <RNButton onPress={HandleSelectMarraigePhoto}>Upload Marriage Photo</RNButton>
                    </TouchableOpacity>
                    <View style={{
                      width: "48%",
                    }}>
                      {marraigePhoto && <Image source={{ uri: marraigePhoto }} style={{ width: 100, height: 100, alignSelf: "flex-end" }} />}
                    </View>
                  </View>
                  <Text style={{
                    color: "red",
                    fontFamily: fontFamilyPoppins[400],
                    fontSize: 12,
                    marginHorizontal: 15
                  }}>{
                      marraigePhoto == null && errorMessage
                        ? errorMessage
                        : errorMessages.marraigePhotoError
                    }</Text>
                  <View style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: 10
                  }}>
                    <TouchableOpacity style={{
                      width: "48%"
                    }}>
                      <RNButton onPress={HandleSelectMarraigeInvitation}>Upload Invitation Card</RNButton>
                    </TouchableOpacity>
                    <View style={{
                      width: "48%",
                    }}>
                      {marraigePhoto && <Image source={{ uri: marraigeInvitation }} style={{ width: 100, height: 100, alignSelf: "flex-end" }} />}
                    </View>
                  </View>
                  <Text style={{
                    color: "red",
                    fontFamily: fontFamilyPoppins[400],
                    fontSize: 12,
                    marginHorizontal: 15
                  }}>{
                      marraigeInvitation == null && errorMessage
                        ? errorMessage
                        : errorMessages.marraigeInvitationError
                    }</Text>
                  <View style={{
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: 10
                  }}>
                    <TouchableOpacity style={{
                      width: "48%"
                    }}>
                      <RNButton onPress={HandleSelectMarraigeCertificate}>Upload Marriage Certificate</RNButton>
                    </TouchableOpacity>
                    <View style={{
                      width: "48%",
                    }}>
                      {marraigePhoto && <Image source={{ uri: marraigeCertificate }} style={{ width: 100, height: 100, alignSelf: "flex-end" }} />}
                    </View>
                  </View>
                  <Text style={{
                    color: "red",
                    fontFamily: fontFamilyPoppins[400],
                    fontSize: 12,
                    marginHorizontal: 15
                  }}>{
                      marraigeCertificate == null && errorMessage
                        ? errorMessage
                        : errorMessages.marraigeCertificateError
                    }</Text>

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
    </>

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
  radioContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  radioButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    marginRight: 8,
  },
  radioButtonLabel: {
    fontSize: 16,
  },
  radioText: {
    fontSize: 16,
    marginRight: 10,
  },
});
