import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { RNButton, RNText } from '../../../components';
import { IMAGE_URL } from '../../../utils/urls';
import { color } from '../../../theme';
import { Icon } from '@rneui/themed';
import Logo from '../../../assets/icons/logo.png';
import moment from 'moment';
import * as Progress from 'react-native-progress';
import mainApi from '../../../utils/MainApi';

export const ProfileDetailsCard = ({ profileId }) => {
  const [profileDetails, setProfileDetails] = useState([]);
  useEffect(() => {
    ProfileDetails();
  }, [])

  const ProfileDetails = () => {
    mainApi.singleProfileDetails({
      profile_id: profileId
    })
      .then((res) => {
        if (res?.status) {
          setProfileDetails(res?.data);
          console.log(res,"<========");
        }
      })
      .catch((err) => {
        console.log(err, "<== errr");
      })
  }

  return (
    <View style={styles.container}>
      <View>
        <Image
          resizeMode="stretch"
          source={{
            uri: profileDetails?.picture1,
          }}
          style={styles.imageStyle}
        />

        <Image source={Logo} style={styles.logoStyle} />

        <View style={styles.innerContainer}>
          <View style={{
            alignSelf: "flex-end"
          }}>
            <View
              style={{
                backgroundColor: color.bgColor,
                paddingVertical: 8,
                paddingHorizontal: 8,
                marginTop: 8,
                alignItems: 'center',
              }}>
              <RNText size={10}>Probablity 95%</RNText>
              <Progress.Bar
                width={100}
                height={1}
                borderRadius={10}
                progress={0.9}
                color={color.dotColor}
              />
            </View>
          </View>
        </View>
      </View>


      <View>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10, marginTop: 10 }}>
          <RNText size={18} fontWeight={600}>
          {profileDetails?.first_name} {profileDetails?.middle_name} {profileDetails?.last_name}
          </RNText>
          <Icon
            type="material-community"
            name="check-decagram"
            color={color.green}
            style={{ marginLeft: 8 }}
          />
        </View>
        <RNText style={{
          marginBottom: 10
        }} size={14} fontWeight={600}>
          {profileDetails?.business_type} {profileDetails?.service_department} {profileDetails?.servicetype} 
        </RNText>
        <RNText size={13} fontWeight={600}>
          Location : {profileDetails?.city_name}, {profileDetails?.state_name}
        </RNText>
      </View>

      <View style={styles.mainYellowDiv}>
        <View>
          <RNText size={14} fontWeight={600}>
            Age
          </RNText>
          <RNText style={[styles.textStyle, {
            textAlign: "left"
          }]} size={12} fontWeight={700}>
            {profileDetails?.age}
          </RNText>
        </View>

        <View>
          <RNText size={14} fontWeight={600}>
            Height
          </RNText>
          <RNText style={[styles.textStyle, {
            textAlign: "center"
          }]} size={12} fontWeight={700}>
           {profileDetails?.height}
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
        <RNButton>Send Response</RNButton>
      </View>

    </View>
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
    opacity: 0.9,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  logoStyle: {
    position: 'absolute',
    right: 4,
    top: 10,
    height: 60,
    width: 60,
    opacity: 0.5,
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
