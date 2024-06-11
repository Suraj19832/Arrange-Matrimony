import { Dimensions, Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { RNText } from '../../../components';
import { IMAGE_URL } from '../../../utils/urls';
import { color } from '../../../theme';
import { Icon } from '@rneui/themed';
import Logo from '../../../assets/icons/logo.png';
import moment from 'moment';
import * as Progress from 'react-native-progress';
import { TextInput } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Height = Dimensions.get('screen').height;
const Width = Dimensions.get('screen').width;

export const Search = () => {
  return (
    <View style={styles.inputMainDiv}>
      <TextInput
        placeholder='Search'
        placeholderTextColor={color.grey}
        style={styles.textInputStyle}
      />
      <Ionicons
        name="search"
        size={30}
        color={color.grey}
        style={{ paddingLeft: 10 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputMainDiv: {
    backgroundColor: color.bgColor,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: 15,
    borderRadius: 30,
    elevation: 2,
    shadowColor: color.lightPinkShadow,
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center"
  },
  textInputStyle: {
    // fontSize: 14
  }
});
