import React from 'react';
import {Input} from '@rneui/themed';
import {color, fontFamilyPoppins} from '../../theme';

const RNInput = props => {
  const {
    leftIcon,
    rightIcon,
    ref,
    value,
    placeholder = '',
    onChangeText,
    errorStyle,
    disabled,
    errorMessage,
    secureTextEntry,
    keyboardType,
    containerStyle,
    style,
    maxLength,
    editable,
    inputContainerStyle,
    label = '',
    labelStyle,
    ...rest
  } = props;
  return (
    <>
      <Input
        ref={ref}
        editable={editable}
        placeholder={placeholder}
        placeholderTextColor={color.textPrimaryColor}
        containerStyle={{...containerStyle}}
        style={{
          fontFamily: fontFamilyPoppins[400],
          fontSize: 16,
          color: color.textPrimaryColor,
          ...style,
        }}
        disabled={disabled}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
        maxLength={maxLength}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        errorStyle={{
          color: 'red',
          fontFamily: fontFamilyPoppins[400],
          fontSize: 12,
          ...errorStyle,
        }}
        errorMessage={errorMessage}
        inputContainerStyle={[
          {
            borderColor: color.redColor,
            borderBottomWidth: 1.5,
          },
          {...inputContainerStyle},
        ]}
        label={label}
        labelStyle={[
          {
            color: color.grey,
            fontFamily: fontFamilyPoppins[400],
            fontSize: 14,
          },
          {...labelStyle},
        ]}
        {...rest}
      />
    </>
  );
};

export {RNInput};
