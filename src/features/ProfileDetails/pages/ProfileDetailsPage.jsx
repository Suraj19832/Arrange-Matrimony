import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { color } from '../../../theme';
import { Header, NormalButton, RNButton } from '../../../components';
import { ProfileDetailsCard } from '../components';
import { FlatList } from 'react-native-gesture-handler';

export const ProfileDetailsPage = ({ route }) => {
  let Id = route.params.profileId;

  return (
    <View style={styles.container}>
      <Header title={'Short Details'} isBorderLine />
      <ProfileDetailsCard profileId={Id} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
});
