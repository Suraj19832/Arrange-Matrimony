import {View, StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';

import LinearGradient from 'react-native-linear-gradient';
import {color} from '../../theme';
import {RNText} from '../Text/RNText';

export const NormalButton = props => {
  const {children, onPress} = props;
  return (
    <View style={style.container}>
      <LinearGradient
        colors={[color.dotColor, color.dotColor2]}
        start={{x: 0.0, y: 1.0}}
        end={{x: 1.0, y: 1.0}}
        style={{
          padding: 2,
          borderRadius: 4,
        }}>
        <TouchableOpacity
          activeOpacity={1}
          style={style.buttonContainer}
          onPress={onPress}>
          <RNText fontWeight={500} style={style.titleStyle}>
            {children}
          </RNText>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 10,
    borderRadius: 10,
    backgroundColor: color.bgColor,
    // paddingHorizontal: 10,
    minWidth: '36%',
  },
  buttonContainer: {
    backgroundColor: color.bgColor,
    borderRadius:2,
    height: 46,
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center"
  },
  titleStyle: {
    textAlign: 'center',
    color: color.dotColor,
    paddingVertical: 10,
    fontSize:12
  },
});
