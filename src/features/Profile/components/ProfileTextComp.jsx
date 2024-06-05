import {StyleSheet, View} from 'react-native';
import React from 'react';
import {RNText} from '../../../components';
import {color} from '../../../theme';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
export const ProfileTextComponent = ({
  text1 = 'Test',
  text2 = 'test',
  showIcon = false,
}) => {
  return (
    <View style={styles.container}>
      <RNText fontWeight={500} size={14}>
        {text1}
      </RNText>
      <View style={{flexDirection: 'row', paddingHorizontal: 12}}>
        <RNText
          fontWeight={500}
          size={14}
          style={{color: color.textColorSecondary}}>
          {text2} {showIcon ? '/-' : ''}
        </RNText>
        {showIcon && (
          <MaterialCommunityIcons
            name="check-decagram"
            size={20}
            color={color.green}
            style={{paddingLeft: 10}}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: color.redColor,
    borderBottomWidth: 0.5,
    paddingVertical: 10,
    marginHorizontal: 10,
    marginVertical: 10,
  },
});
