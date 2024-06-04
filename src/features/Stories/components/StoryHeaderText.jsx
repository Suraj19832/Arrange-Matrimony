import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {RNText} from '../../../components';
import {color, fontFamilyRob} from '../../../theme';

export const StoryHeaderText = ({title1 = 'Title1', title2 = 'Title2'}) => {
  return (
    <View style={styles.container}>
      <RNText
        size={30}
        style={{
          fontFamily: fontFamilyRob[400],
          color: color.textBlackColor,
        }}>
        {title1}{' '}
      </RNText>
      <RNText
        size={30}
        style={{fontFamily: fontFamilyRob[700], color: color.dotColor}}>
        {title2}
      </RNText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: color.greyTertiary,
    paddingVertical: 10,
    justifyContent: 'center',
  },
});
