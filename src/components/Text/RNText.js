import {Text, View} from 'react-native';
import {color, fontFamilyPoppins} from '../../theme';

export const RNText = props => {
  const {size = 16, fontWeight = 400, children, ...textProps} = props;
  return (
    <View>
      <Text
        {...textProps}
        style={[
          {
            color: color.textPrimaryColor,
            fontFamily: fontFamilyPoppins[fontWeight],
            fontSize: size,
            flexWrap:"wrap"
          },
          textProps?.style,
        ]}>
        {children}
      </Text>
    </View>
  );
};
