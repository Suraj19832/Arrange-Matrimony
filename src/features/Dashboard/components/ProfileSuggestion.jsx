import {FlatList, View} from 'react-native';
import React from 'react';
import {RNText} from '../../../components';
import {color, fontFamilyRob} from '../../../theme';
import {ProfileCard} from './ProfileCard';
import {cardStyles} from '../utils/cardStyle';

export const ProfileSuggestion = () => {
  return (
    <View>
      <View style={[cardStyles.container, {marginTop: 10}]}>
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
          style={{fontFamily: fontFamilyRob[700], color: color.dotColor}}>
          Suggestion{' '}
        </RNText>
      </View>
      <FlatList
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={keyRecent => keyRecent}
        data={['1', '2', '3', '4']}
        renderItem={recentItem => (
          <View>
            <ProfileCard />
          </View>
        )}
      />
    </View>
  );
};
