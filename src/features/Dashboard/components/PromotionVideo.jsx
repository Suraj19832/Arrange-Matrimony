import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { RNText } from '../../../components';
import { color, fontFamilyRob } from '../../../theme';
import YoutubePlayer from 'react-native-youtube-iframe';
import { cardStyles } from '../utils/cardStyle';
import Video from 'react-native-video';
import IVSPlayer from 'amazon-ivs-react-native-player';

const URL =
  'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

export const PromotionVideo = ({ data }) => {
  return (
    <View>
      <View style={[cardStyles.container, { marginTop: 14 }]}>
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
          style={{ fontFamily: fontFamilyRob[700], color: color.dotColor }}>
          Video{' '}
        </RNText>
      </View>
      <View style={{ marginHorizontal: 10 }}>
        {/* <Video
          source={{ uri: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" }}   // Video URL from API
          // style={{
          //   height:220
          // }}
          controls={true}  
          height={220}// To show video controls
        /> */}
        {/* <YoutubePlayer
          height={220}
          // play={playing}

          videoId={'iee2TATGMyI'}
        /> */}
        <FlatList
          data={data}
          renderItem={({ item }) => {
            return (
              <IVSPlayer
                style={{
                  height: 220
                }}
                streamUrl={item?.video_url} />
            )
          }}
        />
        {/* <IVSPlayer
          style={{
            height: 220
          }}
          streamUrl={URL} />
        <IVSPlayer
          style={{
            height: 220
          }}
          streamUrl={URL} /> */}
      </View>
    </View>
  );
};
