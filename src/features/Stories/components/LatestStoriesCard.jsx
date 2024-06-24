import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {RNText} from '../../../components';
import {color, fontFamilyDamion, fontFamilyRob} from '../../../theme';
import {Image} from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { FirstLetterUppercase } from '../../../utils/utils';

export const LatestStoriesCard = ({index,data}) => {
  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        <View style={{marginBottom: 10}}>
          <Image
            // height={180}
            resizeMode="contain"
            style={styles.imageStyle}
            source={{
              uri: 'https://imagevars.gulfnews.com/2019/02/01/RDS_190201-wedding-1549018149958_16a4a156b09_large.jpg',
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
            <RNText style={[styles.textStyle, {color: color.yellow}]}>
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
