import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { RNText } from '../../../components';
import { color, fontFamilyRob } from '../../../theme';
import YoutubePlayer from 'react-native-youtube-iframe';
import { cardStyles } from '../utils/cardStyle';
import Video from 'react-native-video';
import IVSPlayer from 'amazon-ivs-react-native-player';
import AntDesign from 'react-native-vector-icons/AntDesign';

const URL =
  'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

export const PromotionVideo = ({ data }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const playerRef = useRef(null);

  useEffect(() => {
    if (playerRef.current) {
      playerRef.current.pause();
    }
  }, []);

  const togglePlayPause = () => {
    if (playerRef?.current) {
      if (isPlaying) {
        playerRef?.current?.pause();
      } else {
        playerRef?.current?.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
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
              <>
                <IVSPlayer
                  style={{
                    height: 220
                  }}
                  streamUrl={item?.video_url}
                  ref={playerRef}
                  autoPlay={false}
                />
                <TouchableOpacity style={styles.button} onPress={togglePlayPause}>
                  <Text style={styles.buttonText}>{isPlaying ? <AntDesign size={40} name="pausecircleo" /> : <AntDesign size={40} name="playcircleo" />}</Text>
                </TouchableOpacity>
              </>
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
const styles = StyleSheet.create({
  // container: {
  //   flex: 1,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  // },
  // video: {
  //   width: '100%',
  //   height: '100%',
  // },
  button: {
    position: 'absolute',
    width: "20%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    top: "40%",
    left: "40%"
    // transform: [{ translateX: -50 }, { translateY: -50 }],
    // backgroundColor: 'rgba(0, 0, 0, 0.5)',
    // borderRadius: 25,
    // padding: 10,
  },
  // buttonText: {
  //   color: 'white',
  //   fontSize: 18,
  // },
});
