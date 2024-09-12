import { FlatList, View } from 'react-native';
import React from 'react';
import { RNText } from '../../../components';
import { color, fontFamilyRob } from '../../../theme';
import { ProfileCard } from './ProfileCard';
import { cardStyles } from '../utils/cardStyle';
import { useNavigation } from '@react-navigation/native';

export const RecentProfile = ({ data, handleToggleLike }) => {
const navigation = useNavigation();

  const handleShowDetailsPage = (id) => {
    navigation.navigate('ProfileDetailsPage', { profileId: id });
  }
  
  return (
    <View>
      <View style={cardStyles.container}>
        <RNText
          size={30}
          style={{
            fontFamily: fontFamilyRob[400],
            color: color.textBlackColor,
          }}>
          Recent{' '}
        </RNText>
        <RNText
          size={30}
          style={{ fontFamily: fontFamilyRob[700], color: color.dotColor }}>
          Profile{' '}
        </RNText>
      </View>
      <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ backgroundColor: color.bgColor }}
        keyExtractor={(keyRecent,index) => index}
        data={data}
        renderItem={({ item }) => {
          return (
            <View style={{ backgroundColor: color.bgColor }}>
              <ProfileCard
                data={item}
                onToggleLike={handleToggleLike}
                ShowDetails={() => {
                  handleShowDetailsPage(item?.profile_id)
                }}
              />
            </View>
          )
        }}
      />
    </View>
  );
};
