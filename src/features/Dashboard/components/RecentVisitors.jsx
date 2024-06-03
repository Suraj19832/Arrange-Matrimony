import {View, Text, FlatList} from 'react-native';
import React from 'react';
import {ProfileCard} from './ProfileCard';
import {RNText} from '../../../components';
import {color, fontFamilyRob} from '../../../theme';
import {cardStyles} from '../utils/cardStyle';

export const RecentVisitors = () => {
  return (
    <View>
      <View
        style={[
          cardStyles.container,
          {marginTop: 12, flexDirection: 'column'},
        ]}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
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
            style={{
              fontFamily: fontFamilyRob[700],
              color: color.dotColor,
            }}>
            Visitors{' '}
          </RNText>
        </View>
        <RNText size={10}>Who Recently visit your profile</RNText>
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
