import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { color } from '../../../theme';
import { Header, NormalButton, RNButton } from '../../../components';
import { useNavigation } from '@react-navigation/native';
import RangeSlider from 'react-native-range-slider'

export const SearchPage = () => {
  const navigation = useNavigation()
  const [likeLists, setlikeLists] = useState("");

  const handleShowDetails = () => {
    navigation.navigate('ProfileDetailsPage');
  }

  return (
    <View style={styles.container}>
      <Header title={'Search'} isBorderLine />
      <RangeSlider
        minValue={0}
        maxValue={100}
        tintColor={'blue'}
        handleBorderWidth={1}
        handleBorderColor="teal"
        selectedMinimum={20}
        selectedMaximum={40}
        style={{ flex: 1, height: 70, padding: 10, backgroundColor: 'red' }}
        onChange={(data) => { console.log(data); }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
});
