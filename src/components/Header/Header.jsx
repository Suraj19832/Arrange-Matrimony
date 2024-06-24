import React from 'react';
import { Icon } from '@rneui/themed';
import { StyleSheet, View, Image } from 'react-native';
import { color, fontFamilyRob } from '../../theme';
import { useNavigation } from '@react-navigation/native';
import { RNText } from '../Text/RNText';
import hrtCart from '../../assets/images/cart_heart.png';


export const Header = ({ onPress, title, isBorderLine = false, rightIcon }) => {
  const navigation = useNavigation();
  return (
    <View
      style={[
        style.container,
        isBorderLine && {
          borderBottomWidth: 0.5,
          borderBottomColor: color.redColor,
        },
        rightIcon && {
          flexDirection: "row",
          justifyContent: "space-between",
        }
      ]}>
      <View style={style.innerContainer}>
        <Icon
          type="material-community"
          name="chevron-left"
          size={34}
          color={color.dotColor}
          onPress={() => (onPress ? onPress : navigation?.goBack())}
        />
        <RNText style={style.textStyle}>{title}</RNText>
      </View>
      {rightIcon && (
        <View>
          <Image
            source={hrtCart}
            style={{
              width: 30,
              height: 30,
              marginRight: 15
            }}
          />
        </View>
      )}
    </View>
  );
};
const style = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: color.bgColor,
    marginVertical: 10,
  },
  innerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textStyle: {
    fontFamily: fontFamilyRob[400],
    fontSize: 18,
    color: color.dotColor,
  },
});
