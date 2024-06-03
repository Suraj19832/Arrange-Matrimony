import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {RNText} from '../../../components';
import {color, fontFamilyRob} from '../../../theme';
import YoutubePlayer from 'react-native-youtube-iframe';
import {cardStyles} from '../utils/cardStyle';
export const PromotionVideo = () => {
  return (
    <View>
      <View style={[cardStyles.container, {marginTop: 12}]}>
        <RNText
          size={30}
          style={{
            fontFamily: fontFamilyRob[400],
            color: color.textBlackColor,
          }}>
          Promotion{' '}
        </RNText>
        <RNText
          size={30}
          style={{fontFamily: fontFamilyRob[700], color: color.dotColor}}>
          Video{' '}
        </RNText>
      </View>
      <View style={{marginHorizontal: 10}}>
        <YoutubePlayer
          height={210}
          // play={playing}

          videoId={'iee2TATGMyI'}
        />
      </View>
    </View>
  );
};
