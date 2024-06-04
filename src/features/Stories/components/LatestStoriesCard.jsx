import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {RNText} from '../../../components';
import {color, fontFamilyDamion, fontFamilyRob} from '../../../theme';
import {Image} from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';

export const LatestStoriesCard = () => {
  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        <View style={{marginBottom: 10}}>
          <Image
            // height={180}
            resizeMode="contain"
            style={styles.imageStyle}
            source={{
              uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5a5uCP-n4teeW2SApcIqUrcQApev8ZVCJkA&usqp=CAU',
            }}
          />
        </View>
        <LinearGradient
          style={styles.innerCardContainer}
          colors={['#D3215B', '#F25888']}>
          <View>
            <RNText size={18} style={styles.textStyle}>
              Sougata Mukherjee
            </RNText>
            <RNText style={[styles.textStyle, {color: color.yellow}]}>
              Weds
            </RNText>
            <RNText size={18} style={styles.textStyle}>
              Debolina Bhattacharjee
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
