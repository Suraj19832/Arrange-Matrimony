import {View, Text, FlatList} from 'react-native';
import React from 'react';
import {RNText} from '../../../components';
import {
  ImageSliderDash,
  MyProfileCard,
  ProfileCard,
  ProfileSuggestion,
  PromotionVideo,
  RecentProfile,
  RecentVisitors,
} from '../components';
import {color, fontFamilyRob} from '../../../theme';
import YoutubePlayer from 'react-native-youtube-iframe';
import {Icon} from '@rneui/themed';
import {useDrawerStatus} from '@react-navigation/drawer';

export const Dashboard = () => {
  return (
    <>
      <FlatList
        data={[{key: 'Dashboard'}]}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.key}
        contentContainerStyle={{
          backgroundColor: color.bgColor,
          paddingBottom: 120,
        }}
        ListHeaderComponent={
          <>
            <MyProfileCard />
            <ImageSliderDash />
          </>
        }
        renderItem={item => (
          <View>
            <RecentProfile />
            <ProfileSuggestion />
            <PromotionVideo />
            <RecentVisitors />
          </View>
        )}
      />
    </>
  );
};
