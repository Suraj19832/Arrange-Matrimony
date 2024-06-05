import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {IMAGE_URL} from '../../../utils/urls';
import {RNText} from '../../../components';
import {color} from '../../../theme';

export const StatementCard = () => {
  return (
    <View style={styles.container}>
      <View style={styles.rowContainer}>
        <Image
          height={120}
          source={{uri: IMAGE_URL}}
          resizeMethod="contain"
          style={{aspectRatio: 1 / 1, borderRadius: 20, marginRight: 16}}
        />
        <View>
          <RNText fontWeight={600} size={21} style={{paddingBottom: 4}}>
            Riyan Roy
          </RNText>
          <RNText size={12} fontWeight={600} style={{paddingBottom: 4}}>
            9876543210
          </RNText>
          <RNText
            size={12}
            fontWeight={600}
            style={{color: color.textTertiaryColor}}>
            14.05.2024
          </RNText>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.lightPink,
    marginHorizontal: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 20,
    marginVertical: 8,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
