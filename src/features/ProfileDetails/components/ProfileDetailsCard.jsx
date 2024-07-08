import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { RNButton, RNText } from '../../../components';
import { IMAGE_URL } from '../../../utils/urls';
import { color } from '../../../theme';
import { Icon } from '@rneui/themed';
import Logo from '../../../assets/icons/logo.png';
import moment from 'moment';
import * as Progress from 'react-native-progress';
import mainApi from '../../../utils/MainApi';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Loader } from '../../../components/Loader/Loader';
import { FirstLetterUppercase } from '../../../utils/utils';
import { useNavigation } from '@react-navigation/native';

export const ProfileDetailsCard = ({ profileId }) => {
  const navigation = useNavigation();
  const [profileDetails, setProfileDetails] = useState([]);
  const [shortList, setShortList] = useState(false);
  const [like, setLike] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    ProfileDetails();
  }, [])

  const ProfileDetails = () => {
    setLoading(true);
    mainApi.singleProfileDetails({
      profile_id: profileId
    })
      .then((res) => {
        if (res?.status) {
          setProfileDetails(res?.data);
          console.log(res, "<========");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err, "<== errr");
        setLoading(false);
      })
  }

  const HandleAddToShortList = (custId, shortList) => {
    console.log(custId, '<==========custId');
    mainApi.profileShortList({
      shortlist_customer_id: custId
    })
      .then((res) => {
        if (res?.status) {
          ProfileDetails();
          console.log("<=======sdxswndxdxaw");
        }
      })
      .catch((err) => {
        console.log(err);
      })
  }

  const handleToggleLike = (customerId) => {
    console.log(customerId, '<==========customerId');
    mainApi.profileLike({
      receiver_customer_id: customerId
    })
      .then((res) => {
        if (res?.status) {
          ProfileDetails();
        }
      })
      .catch((err) => {
        console.log(err, "<-----err");
      });
  };
  

  return (
    <>
      {loading == true ? (
        <Loader />
      ) : (

        <View style={styles.container}>
          <View>
            <TouchableOpacity
              onPress={() => {
                console.log("akjcnaskjncjasncxjs");
                navigation.navigate('FullScreenImage', { uri: profileDetails?.picture1 });
              }}
            >
              <Image
                // resizeMode="stretch"
                source={{
                  uri: profileDetails?.picture1,
                }}
                style={styles.imageStyle}
              />
            </TouchableOpacity>


            <Image source={Logo} style={styles.logoStyle} />
            <View style={styles.likeView}>
              <Ionicons
                onPress={() => {
                  handleToggleLike(profileDetails?.customer_id)
                }}
                name={profileDetails?.profile_liked ? profileDetails?.profile_liked == 1 ? 'heart-sharp' : 'heart-outline' : 'heart-sharp'}
                size={25}
                color={color.dotColor}
              />
            </View>
            <View style={styles.innerContainer}>
              <View style={{
                alignSelf: "flex-end"
              }}>
                {profileDetails?.probability != null ? (
                  <View
                    style={{
                      backgroundColor: color.bgColor,
                      paddingVertical: 8,
                      paddingHorizontal: 15,
                      paddingBottom: 10,
                      marginTop: 8,
                      alignItems: 'center',
                      borderRadius: 5
                    }}>
                    <RNText size={10}>Probablity {profileDetails?.probability}%</RNText>
                    <Progress.Bar
                      width={100}
                      height={1}
                      borderRadius={10}
                      progress={profileDetails?.probability / 100}
                      color={color.dotColor}
                    />
                  </View>
                ) : null}
              </View>
            </View>
          </View>


          <View>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 10,
              marginTop: 10,
            }}>
              <RNText
                // style={{
                //   width: "80%"
                // }}
                size={18} fontWeight={600}>
                {FirstLetterUppercase(profileDetails?.first_name)} {FirstLetterUppercase(profileDetails?.middle_name)} {FirstLetterUppercase(profileDetails?.last_name)}
              </RNText>
              <View>
                {profileDetails?.status == "Y" && (
                  <Icon
                    name="check-decagram"
                    type="material-community"
                    color={color.green}
                    size={35}
                    style={{
                      marginRight: 50,
                      marginLeft: 5
                    }}
                  />
                )}
              </View>
            </View>
            <RNText style={{
              marginBottom: 10
            }} size={14} fontWeight={600}>
              {profileDetails?.business_type} {profileDetails?.service_department} {profileDetails?.servicetype}
            </RNText>
            <View style={{
              flexDirection: "row",
              alignItems: "center"
            }}>
              <RNText size={13} fontWeight={600}>
                Location :
              </RNText>
              <RNText size={13} fontWeight={600} style={{ marginLeft: 5, color: color.textDeepGrey }}>
                {profileDetails?.city_name}, {profileDetails?.state_name}
              </RNText>
            </View>
          </View>

          <View style={styles.mainYellowDiv}>
            <View>
              <RNText size={14} fontWeight={600}>
                Age
              </RNText>
              <RNText style={[styles.textStyle, {
                textAlign: "left"
              }]} size={12} fontWeight={700}>
                {profileDetails?.age ? `${profileDetails?.age} Years` : ""}
              </RNText>
            </View>

            <View>
              <RNText size={14} fontWeight={600}>
                Height
              </RNText>
              <RNText style={[styles.textStyle, {
                textAlign: "center"
              }]} size={12} fontWeight={700}>
                {profileDetails?.height} ft
              </RNText>
            </View>

            <View>
              <RNText size={14} fontWeight={600}>
                Monthly Income
              </RNText>
              <RNText style={[styles.textStyle, {
                textAlign: "right"
              }]} size={12} fontWeight={700}>
                {profileDetails?.monthly_income}
              </RNText>
            </View>
          </View>

          <View style={{ flex: 1 }}>
            <RNButton
              onPress={() => {
                HandleAddToShortList(profileDetails?.customer_id, profileDetails?.profile_shortlisted)
              }}
            >{profileDetails?.profile_shortlisted == "1" ? "Remove from Shortlist" : "Add to Shortlist"}</RNButton>
          </View>

        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
  },
  imageStyle: {
    aspectRatio: 1 / 1,
    width: '100%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  innerContainer: {
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    // opacity: 0.9,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  logoStyle: {
    position: 'absolute',
    left: 10,
    top: 10,
    height: 60,
    width: 60,
    opacity: 0.5,
  },
  likeView: {
    position: 'absolute',
    right: 10,
    top: 10,
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: color.bgColor,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  mainYellowDiv: {
    backgroundColor: color?.yellow70,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 6
  },
  textStyle: {
    color: color?.textDeepGrey
  }
});
