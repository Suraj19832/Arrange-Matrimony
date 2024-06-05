import React from 'react';
import {Button} from '@rneui/themed';
import {color, fontFamilyPoppins} from '../../theme';
import LinearGradient from 'react-native-linear-gradient';

export const RNButton = props => {
  const {
    btnContainerStyle,
    mainContainerStyle,
    children = 'No Text',
    titleStyle,
    disabled,
    onPress,
    loading,
    loadingStyle,
    iconName,
    iconSize,
    iconColor = 'black',
    iconContainerStyle,
    iconRight,
    iconLeft,
    gradientColors,
  } = props;
  return (
    <LinearGradient
      colors={
        gradientColors
          ? gradientColors
          : disabled
          ? [color.buttonDColor1, color.buttonDColor2]
          : [color.dotColor, color.dotColor2]
      }
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      style={[
        {
          borderRadius: 5,
          height: 44,
          minWidth: '36%',
          paddingHorizontal: 10,
          elevation: 4,
          backgroundColor: '#FFF',
          pointerEvents: disabled ? 'none' : null,
        },
        {...mainContainerStyle},
      ]}>
      <Button
        title={children}
        onPress={onPress}
        // disabled={disabled}
        loading={loading}
        loadingProps={loadingStyle}
        titleStyle={[
          {fontFamily: fontFamilyPoppins[500], color: color.bgColor},
          titleStyle,
        ]}
        buttonStyle={[
          {
            paddingLeft: 0,
            height: 50,
            borderRadius: 10,
            backgroundColor: 'transparent',
          },
          {...btnContainerStyle},
        ]}
        icon={{
          name: iconName,
          type: 'font-awesome',
          size: iconSize,
          color: iconColor,
        }}
        iconContainerStyle={iconContainerStyle}
        iconRight={iconRight ? true : iconLeft ? false : false}
      />
    </LinearGradient>
  );
};
