import {StyleSheet, View} from 'react-native';
import {RNText} from '../Text/RNText';
import {color} from '../../theme';

export const RNCard = props => {
  const {children, ...containerStyle} = props;
  return <View style={[style.container, {containerStyle}]}>{children}</View>;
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
    // shadowColor: '#8800001A',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 1,
    shadowRadius: 4,
  },
});
