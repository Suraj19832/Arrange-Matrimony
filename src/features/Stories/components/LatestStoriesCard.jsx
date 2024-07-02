import { Dimensions, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { RNText } from '../../../components';
import { color, fontFamilyDamion, fontFamilyRob } from '../../../theme';
import { Image } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { FirstLetterUppercase } from '../../../utils/utils';

export const LatestStoriesCard = ({ index, data }) => {
  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        <View style={{
          marginBottom: 10,
          flexDirection: "row",
          justifyContent: "space-between"
        }}>
          <Image
            // height={180}
            resizeMode="stretch"
            style={{
              // aspectRatio: 16 / 9,
              height: 180,
              width: Dimensions.get("window").width * 0.42,
              borderRadius: 6,
              // objectFit: "contain"
            }}
            source={{
              uri: data?.bride_photo
              // uri: "https://cdn0.weddingwire.in/article/1790/3_2/1280/jpg/40971-married-couple-qoutes-thelightsmiths-kiss.jpeg"
            }}
          />
          <Image
            //   height={100}
            resizeMode="stretch"
            style={{
              // aspectRatio: 16 / 9,
              height: 180,
              width: Dimensions.get("window").width * 0.42,
              borderRadius: 6,
              // objectFit: "contain"
            }}
            source={{
              uri: data?.groom_photo
              // uri: "https://cdn0.weddingwire.in/article/1790/3_2/1280/jpg/40971-married-couple-qoutes-thelightsmiths-kiss.jpeg"
            }}
          />

        </View>
        <LinearGradient
          style={styles.innerCardContainer}
          colors={['#D3215B', '#F25888']}>
          <View>
            <RNText size={18} style={styles.textStyle}>
              {FirstLetterUppercase(data?.bride_first_name)} {FirstLetterUppercase(data?.bride_middle_name)} {FirstLetterUppercase(data?.bride_first_name)}
            </RNText>
            <RNText style={[styles.textStyle, { color: color.yellow }]}>
              Weds
            </RNText>
            <RNText size={18} style={styles.textStyle}>
              {FirstLetterUppercase(data?.groom_first_name)} {FirstLetterUppercase(data?.groom_middle_name)} {FirstLetterUppercase(data?.groom_last_name)}
            </RNText>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  cardContainer: {
    backgroundColor: color.yellow,
    padding: 10,
    marginHorizontal: 12,
    marginVertical: 12,
    borderRadius: 6,
  },
  innerCardContainer: {
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: 8,
  },
  imageStyle: {
    borderRadius: 6,
    aspectRatio: 16 / 9,
  },
  textStyle: {
    fontFamily: fontFamilyDamion[400],
    color: color.bgColor,
    textAlign: 'center',
  },
});
