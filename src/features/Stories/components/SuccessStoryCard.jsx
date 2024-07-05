import { Dimensions, Image as RNImage, StyleSheet, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { RNText } from '../../../components';
import { color, fontFamilyPoppins } from '../../../theme';
import { Image } from '@rneui/themed';
import { IMAGE_URL } from '../../../utils/urls';
import HeartIcon from '../../../assets/images/red_heart.png';
import { FirstLetterUppercase } from '../../../utils/utils';
export const SuccessStoryCard = ({ index, dataLength, data }) => {

  return (
    <View
      style={{
        flex: index == dataLength ? 1 / 2.1 : 1 / 2,
        marginHorizontal: 12,
      }}>
      <RNImage
        source={HeartIcon}
        resizeMode="contain"
        style={{
          height: 40,
          position: 'absolute',
          //   right: '60%',
          left: -90,
          right: 0,
          zIndex: 1,
          top: 0,
        }}
      />
      <LinearGradient
        colors={[color.linPink1, color.linPink2]}
        start={{ x: 0.0, y: 0.0 }}
        end={{ x: 1.0, y: 1.0 }}
        style={styles.container}>
        <View style={styles.innerContainer}>
          <View style={{
            flexDirection: "row",
            justifyContent: "space-between"
          }}>
            <Image
              //   height={200}
              resizeMode="stretch"
              style={{
                // aspectRatio: 16 / 9,
                height: 100,
                width: Dimensions.get("window").width * 0.17,
                borderTopLeftRadius: 10,
                borderTopRightRadius: 10,
                // objectFit: "contain"
              }}
              source={{
                uri: data?.bride_photo
                // uri: "https://cdn0.weddingwire.in/article/1790/3_2/1280/jpg/40971-married-couple-qoutes-thelightsmiths-kiss.jpeg"
              }}
            />
            <Image
              //   height={200}
              resizeMode="stretch"
              style={{
                height: 100,
                width: Dimensions.get("window").width * 0.17,
                // aspectRatio: 16 / 9,
                borderTopLeftRadius: 10,
                borderTopRightRadius: 10,
                // objectFit: "contain"
              }}
              source={{
                //  uri: "https://cdn0.weddingwire.in/article/1790/3_2/1280/jpg/40971-married-couple-qoutes-thelightsmiths-kiss.jpeg"
                uri: data?.groom_photo
              }}
            />
          </View>
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <RNText fontWeight={600} size={12} style={styles.textStyle}>
              {FirstLetterUppercase(data?.bride_first_name)} {FirstLetterUppercase(data?.bride_middle_name)} {FirstLetterUppercase(data?.bride_last_name)}
            </RNText>
            <RNText fontWeight={400} size={12} style={styles.textStyle}>
              weds
            </RNText>
            <RNText fontWeight={600} size={12} style={styles.textStyle}>
              {FirstLetterUppercase(data?.groom_first_name)} {FirstLetterUppercase(data?.groom_middle_name)} {FirstLetterUppercase(data?.groom_last_name)}
            </RNText>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 4,
    // marginHorizontal: 10,
    marginVertical: 10,
    borderRadius: 10,
    flex: 1 / 2,
    // position: 'relative',
  },
  innerContainer: {
    backgroundColor: color.bgColor,
    padding: 5,
    borderRadius: 10,
    minHeight: 190
  },
  textStyle: {
    color: color.textColorStory,
    textAlign: 'center',
    fontStyle: fontFamilyPoppins[400]
  },
});
