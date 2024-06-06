import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {color} from '../../../theme';
import {NormalButton, RNButton} from '../../../components';
import {LikeSomeoneCard} from '../components';

export const YouLikeSomeonePage = () => {
  return (
    <View style={styles.container}>
      <LikeSomeoneCard />
      <View
        style={{
          flexDirection: 'row',
          marginHorizontal: 10,
          marginVertical: 10,
        }}>
        <View style={{flex: 1}}>
          <NormalButton>Full Details</NormalButton>
        </View>
        <View style={{flex: 1}}>
          <RNButton>Send Response</RNButton>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
});
