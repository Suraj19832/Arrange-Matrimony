import { View, Text, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
import { RNText } from '../../../components';
import {
  ImageSliderDash,
  MyProfileCard,
  ProfileCard,
  ProfileSuggestion,
  PromotionVideo,
  RecentProfile,
  RecentVisitors,
} from '../components';
import { color, fontFamilyRob } from '../../../theme';
import YoutubePlayer from 'react-native-youtube-iframe';
import { Icon } from '@rneui/themed';
import { useDrawerStatus } from '@react-navigation/drawer';
import mainApi from '../../../utils/MainApi';

export const Dashboard = () => {
  const [profileData, setProfileData] = useState([]);
  const [profileSuggestionData, setProfileSuggestionData] = useState([]);
  const [profileRecentData, setProfileRecentData] = useState([]);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    mainApi.profile()
      .then((res) => {
        if (res?.status) {
          setProfileData(res?.data);
          setShowProfile(true)
        }
      })
      .catch((err) => {
        console.log(err);
      })
  }, [])

  useEffect(() => {
    mainApi.profileSuggestion()
    .then((res) => {
      if (res?.status) {
        setProfileSuggestionData(res?.data?.item);
        console.log(res?.data?.item.length,"<================LENGTH");
      }
    })
    .catch((err) => {
      console.log(err);
    })
  },[])

  useEffect(() => {
    mainApi.recentProfileSuggestion()
    .then((res) => {
      if (res?.status) {
        setProfileRecentData(res?.data);
      }
    })
    .catch((err) => {
      console.log(err);
    })
  },[])

  return (
    <>
      <FlatList
        data={[{ key: 'Dashboard' }]}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.key}
        contentContainerStyle={{
          backgroundColor: color.bgColor,
          paddingBottom: 120,
        }}
        ListHeaderComponent={
          <>
            {showProfile && (
              <MyProfileCard profileUrl={profileData?.pictures[0]} userId={profileData?.profile_id} name={`${profileData?.first_name} ${profileData?.last_name}`} />
            )}
            <ImageSliderDash
             caroselImageStyle={{
              resizeMode: 'cover',
              height:180,
              marginTop:20
            }}
             />
          </>
        }
        renderItem={item => (
          <View>
            <RecentProfile data={profileRecentData} />
            <ProfileSuggestion suggestionData={profileSuggestionData} />
            <PromotionVideo />
            {/* <RecentVisitors /> */}
          </View>
        )}
      />
    </>
  );
};
