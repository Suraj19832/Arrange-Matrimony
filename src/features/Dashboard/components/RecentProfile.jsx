import { FlatList, View } from 'react-native';
import React from 'react';
import { RNText } from '../../../components';
import { color, fontFamilyRob } from '../../../theme';
import { ProfileCard } from './ProfileCard';

import { cardStyles } from '../utils/cardStyle';

export const RecentProfile = ({ data }) => {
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
        keyExtractor={keyRecent => keyRecent}
        data={data}
        renderItem={({ item }) => {
          return (
            <View style={{ backgroundColor: color.bgColor }}>
              <ProfileCard data={item} />
            </View>
          )
        }}
      />
    </View>
  );
};
