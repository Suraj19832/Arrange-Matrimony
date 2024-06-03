import React from 'react';
import {Icon} from '@rneui/themed';
import {StyleSheet, View} from 'react-native';
import {color} from '../../theme';
import {useNavigation} from '@react-navigation/native';

export const Header = ({onPress}) => {
  const navigation = useNavigation();
  return (
    <View style={style.container}>
      <View style={style.innerContainer}>
        <Icon
          type="material-community"
          name="chevron-left"
          size={34}
          color={color.dotColor}
          onPress={() => (onPress ? onPress : navigation.goBack())}
        />
      </View>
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
  },
});
