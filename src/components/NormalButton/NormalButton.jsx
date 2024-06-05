import React from 'react';
import {Image, TouchableOpacity, View} from 'react-native';
import {color} from '../../theme';
import TwoHeart from '../../assets/images/two_heart.png';
import {RNText} from '../Text/RNText';

export const NormalButton = ({onPress, title = 'title'}) => {
  return (
    <TouchableOpacity onPress={onPress} style={{alignItems: 'center'}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 2,
          paddingHorizontal: 8,
          paddingVertical: 2,
          borderRadius: 2,
          borderColor: color.dotColor,
        }}>
        <RNText
          fontWeight={500}
          size={16}
          style={{color: color.dotColor, marginRight: 10}}>
          {title}
        </RNText>
        <Image source={TwoHeart} />
      </View>
    </TouchableOpacity>
  );
};
