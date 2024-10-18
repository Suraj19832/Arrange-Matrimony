import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {RNButton, RNText} from '../../../components';
import {IMAGE_URL} from '../../../utils/urls';
import {color} from '../../../theme';
import {Icon} from '@rneui/themed';
import Logo from '../../../assets/icons/logo.png';
import moment from 'moment';
import * as Progress from 'react-native-progress';
import mainApi from '../../../utils/MainApi';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Loader} from '../../../components/Loader/Loader';
import {FirstLetterUppercase} from '../../../utils/utils';
import {useNavigation} from '@react-navigation/native';

export const ProfileDetailsCard = ({profileId}) => {
  // console.log(object)
  const navigation = useNavigation();
  const [profileDetails, setProfileDetails] = useState([]);
  const [shortList, setShortList] = useState(false);
  const [like, setLike] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (profileDetails?.profile_liked == 1) {
      setLike(true);
    } else if (profileDetails?.profile_liked == 0) {
      setLike(false);
    } else {
      setLike(true);
    }
  }, []);

  useEffect(() => {
    ProfileDetails();
  }, []);

  const ProfileDetails = () => {
    setLoading(true);
    mainApi
      .singleProfileDetails({
        profile_id: profileId,
      })
      .then(res => {
        if (res?.status) {
          setProfileDetails(res?.data);
          console.log(res, '<========');
        }
        setLoading(false);
      })
      .catch(err => {
        console.log(err, '<== errr');
        setLoading(false);
      });
  };

  const HandleAddToShortList = (custId, shortList) => {
    console.log(custId, '<==========custId');
    mainApi
      .profileShortList({
        shortlist_customer_id: custId,
      })
      .then(res => {
        if (res?.status) {
          ProfileDetails();
          console.log('<=======sdxswndxdxaw');
        }
      })
      .catch(err => {
        console.log(err);
      });
  };

  const handleToggleLike = customerId => {
    console.log(customerId, '<==========customerId');
    mainApi
      .profileLike({
        receiver_customer_id: customerId,
      })
      .then(res => {
        if (res?.status) {
          // ProfileDetails();
        }
      })
      .catch(err => {
        console.log(err, '<-----err');
      });
    setLike(!like);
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
                console.log('akjcnaskjncjasncxjs');
                navigation.navigate('FullScreenImage', {
                  uri: profileDetails?.picture1,
                });
              }}>
              <Image
                source={
                  profileDetails?.picture1
                    ? {uri: profileDetails?.picture1}
                    : require('../../../assets/images/exist_user.png') // adding local image for null path
                }
                style={styles.imageStyle}
                resizeMode="cover"
              />
            </TouchableOpacity>

            <Image source={Logo} style={styles.logoStyle} />
            <View style={styles.likeView}>
              <Ionicons
                onPress={() => {
                  handleToggleLike(profileDetails?.customer_id);
                }}
                // name={profileDetails?.profile_liked ? profileDetails?.profile_liked == 1 ? 'heart-sharp' : 'heart-outline' : 'heart-sharp'}
                name={like ? 'heart-sharp' : 'heart-outline'}
                size={25}
                color={color.dotColor}
              />
            </View>
            <View style={styles.innerContainer}>
              <View
                style={{
                  alignSelf: 'flex-end',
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
                      borderRadius: 5,
                    }}>
                    <RNText size={10}>
                      Probablity {profileDetails?.probability}%
                    </RNText>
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

          <View
            style={{
              marginBottom: 20,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 10,
                marginTop: 10,
              }}>
              <RNText size={18} fontWeight={600}>
                {profileDetails?.first_name
                  ? profileDetails?.first_name[0]
                  : ''}{' '}
                {FirstLetterUppercase(profileDetails?.middle_name)}{' '}
                {FirstLetterUppercase(profileDetails?.last_name)}
              </RNText>
              <View>
                {profileDetails?.mode == 'offline' && (
                  <Icon
                    name="check-decagram"
                    type="material-community"
                    color={color.green}
                    size={35}
                    style={{
                      marginRight: 50,
                      marginLeft: 5,
                    }}
                  />
                )}
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={14} fontWeight={600}>
                Customer Id :
              </RNText>
              <RNText
                size={14}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.customer_id}
              </RNText>
            </View>
            <View style={styles.mainYellowDiv}>
              <View>
                <RNText size={14} fontWeight={600}>
                  Age
                </RNText>
                <RNText
                  style={[
                    styles.textStyle,
                    {
                      textAlign: 'left',
                    },
                  ]}
                  size={12}
                  fontWeight={700}>
                  {profileDetails?.age ? `${profileDetails?.age} Years` : ''}
                </RNText>
              </View>
              <View>
                <RNText size={14} fontWeight={600}>
                  Height
                </RNText>
                <RNText
                  style={[
                    styles.textStyle,
                    {
                      textAlign: 'center',
                    },
                  ]}
                  size={12}
                  fontWeight={700}>
                  {profileDetails?.height} ft
                </RNText>
              </View>
              <View>
                <RNText size={14} fontWeight={600}>
                  Weight
                </RNText>
                <RNText
                  style={[
                    styles.textStyle,
                    {
                      textAlign: 'right',
                    },
                  ]}
                  size={12}
                  fontWeight={700}>
                  {profileDetails?.weight}
                </RNText>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Skin Color :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.skin_color}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Religion :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.religion_name}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Caste :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.caste_name}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Sub Caste :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.sub_caste_name}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Gothram :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.gothram_name}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Gon :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.gon_name}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Rassi :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.raasi_name}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Maritial Status :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.maritial_status}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Blood Group :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.blood_group}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Education :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.education} {profileDetails?.education_extra}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Monthly Income :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.monthly_income}/-
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Father Alive :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.fatheralive}(
                {profileDetails?.father_occupation})
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Mother Alive :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.motheralive}(
                {profileDetails?.mother_occupation})
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                No.of Elder Brothers :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.no_of_brother}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                No.of Elder Sisters :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.no_of_sister}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                No.of Younger Brothers :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.no_of_brother_younger}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                No.of Younger Sisters :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.no_of_sister_younger}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Elder Brother Married :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.married_brother}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Elder Sister Married :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.married_sister}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Younger Brother Married :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.married_brother_younger}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Younger Sister Married :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.married_sister_younger}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Profession :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.business_type
                  ? `${profileDetails?.business_type},`
                  : ''}
                {profileDetails?.service_department
                  ? `${profileDetails?.service_department},`
                  : ''}
                {profileDetails?.servicetype
                  ? `${profileDetails?.servicetype}`
                  : profileDetails?.servicetype}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Eating Habits :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.eating_habits}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                No.of Children :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.no_of_children}
              </RNText>
            </View>
          </View>

          <View
            style={{
              backgroundColor: color.yellowSecondary,
              padding: 5,
              marginVertical: 10,
            }}>
            <RNText
              style={{
                textAlign: 'center',
              }}
              size={13}
              fontWeight={600}>
              Looking For
            </RNText>
          </View>

          <View style={{marginBottom: 20}}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Religion :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.preferred_religion}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Caste :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.preferred_cast}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Age From :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.preferred_age_from}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Age To :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.preferred_age_to}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Height From :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.preferred_height_from}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Height To :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.preferred_height_to}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Education Type :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.preferred_educationtype}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Employment Type :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.preferred_service_department}{' '}
                {profileDetails?.preferred_business_type}
              </RNText>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <RNText size={13} fontWeight={600}>
                Monthly Income :
              </RNText>
              <RNText
                size={13}
                fontWeight={600}
                style={{marginLeft: 5, color: color.textDeepGrey}}>
                {profileDetails?.preferred_monthly_income}
              </RNText>
            </View>
          </View>

          <View style={{flex: 1, marginBottom: 10}}>
            <RNButton
              onPress={() => {
                HandleAddToShortList(
                  profileDetails?.customer_id,
                  profileDetails?.profile_shortlisted,
                );
              }}>
              {profileDetails?.profile_shortlisted == '1'
                ? 'Remove from Shortlist'
                : 'Add to Shortlist'}
            </RNButton>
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
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainYellowDiv: {
    backgroundColor: color?.yellow70,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 6,
  },
  textStyle: {
    color: color?.textDeepGrey,
  },
});
