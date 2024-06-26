import {StyleSheet, View} from 'react-native';
import React from 'react';
import {color} from '../../theme';

export const RNCard = props => {
  const {children, ...containerStyle} = props;
  return (
    <View style={[style.container, containerStyle?.style]}>{children}</View>
  );
};

const style = StyleSheet.create({
  container: {
    // backgroundColor: color.bgColor,
    // elevation: 4,
    // borderRadius: 10,
    // minHeight: 100,
    backgroundColor: '#FFFF',
    elevation: 4, // Android shadow
    borderRadius: 10,
    minHeight: 60,
    // iOS shadow
    shadowColor: color.redTertiary,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 1,
    shadowRadius: 4,
    width:"92%",
    marginLeft:"4%"
  },
});
