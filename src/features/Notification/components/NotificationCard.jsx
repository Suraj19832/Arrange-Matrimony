import { Image, StyleSheet, View } from 'react-native';
import React from 'react';
import { color } from '../../../theme';
import { RNText } from '../../../components';
import { IMAGE_URL } from '../../../utils/urls';

export const NotificationCard = ({ data }) => {
  console.log(data,"<==========DATAAAAA");
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <Image
          source={{ uri: IMAGE_URL }}
          //   resizeMode="contain"
          height={40}
          width={40}
          borderRadius={1000}
        />
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            width: '90%',
            alignItems: 'center',
          }}>
          <RNText fontWeight={500} style={{ paddingLeft: 10 }}>
            Sougata Mukherjee
          </RNText>
          <RNText fontWeight={400} style={{ paddingLeft: 10 }}>
            Viewed your
          </RNText>

          <RNText fontWeight={500} style={{ paddingHorizontal: 10 }}>
            Profile.
          </RNText>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.lightPink,
    borderRadius: 20,
    paddingVertical: 10,
    marginVertical: 5,
    marginHorizontal: 10,
  },
  innerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  textStyle: {},
});
