import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {Icon} from '@rneui/themed';
import {RNText} from '../../../components';
import {color} from '../../../theme';
import HomeIcon from '../../../assets/icons/home_icon.png';
export const MenuComponent = ({
  iconUri = HomeIcon,
  title = 'Test',
  onPress,
}) => {
  return (
    <TouchableOpacity style={{marginBottom: 10}} onPress={onPress}>
      <View style={styles.container}>
        <Image source={iconUri} />
        <RNText fontWeight={500} size={14} style={styles.textStyle}>
          {title}
        </RNText>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 0.5,
    borderBottomColor: color.redColor,
    paddingVertical: 10,
    flexDirection: 'row',
    alignContent: 'center',
    paddingHorizontal: 10,
    marginHorizontal: 12,
  },
  textStyle: {
    color: color.redColor,
    paddingLeft: 8,
  },
});
