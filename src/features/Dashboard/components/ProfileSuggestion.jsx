import { FlatList, View } from 'react-native';
import React from 'react';
import { RNText } from '../../../components';
import { color, fontFamilyRob } from '../../../theme';
import { ProfileCard } from './ProfileCard';
import { cardStyles } from '../utils/cardStyle';

export const ProfileSuggestion = ({ suggestionData }) => {
  return (
    <View>
      <View style={[cardStyles.container, { marginTop: 14 }]}>
        <RNText
          size={30}
          style={{
            fontFamily: fontFamilyRob[400],
            color: color.textBlackColor,
          }}>
          Profile{' '}
        </RNText>
        <RNText
          size={30}
          style={{ fontFamily: fontFamilyRob[700], color: color.dotColor }}>
          Suggestion{' '}
        </RNText>
      </View>
      <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={keyRecent => keyRecent}
        data={suggestionData}
        renderItem={({ item }) => {
          return (
            <View>
              <ProfileCard data={item} />
            </View>
          )
        }}
      />
    </View>
  );
};
