import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { Icon, Image } from '@rneui/themed';
import { RNText } from '../../../components';
import { color } from '../../../theme';
import LinearGradient from 'react-native-linear-gradient';

export const ProfileCard = ({ data }) => {
  return (
    <View style={style.container}>
      <LinearGradient
        colors={[color.linPink1, color.linPink2]}
        start={{ x: 0.0, y: 1.0 }}
        end={{ x: 1.0, y: 1.0 }}
        style={{
          padding: 6,
          borderRadius: 10,
        }}
      //   colors={[color.dotColor, color.dotColor2]}
      >
        <View style={{ padding: 8, backgroundColor: color.bgColor, borderTopRightRadius: 10, borderTopLeftRadius: 10 }}>
          <Image
            source={{
              uri: data?.picture1,
            }}
            style={{
              height: 160,
              objectFit: "contain",
              aspectRatio: 12 / 9,
              borderTopRightRadius: 10,
              borderTopLeftRadius: 10,
            }}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: color.bgColor,
          }}>
          <RNText size={13} fontWeight={600}>
            {data?.first_name} {data?.middle_name} {data?.last_name}
          </RNText>
          <Icon
            name="check-decagram"
            type="material-community"
            color={color.green}
            style={{ marginLeft: 4 }}
          />
        </View>
        <RNText
          size={10}
          fontWeight={500}
          style={{
            textAlign: 'center',
            paddingHorizontal: 10,
            backgroundColor: color.bgColor,
            flex: 1,
          }}>
          {data?.age} Years,{data?.city_name},{data?.state_name}
        </RNText>
        <RNText
          size={10}
          fontWeight={500}
          style={{
            textAlign: 'center',
            backgroundColor: color.bgColor,
            borderBottomRightRadius: 10,
            borderBottomLeftRadius: 10,
          }}>
          {data?.religion_name},{data?.mother_tongue}
        </RNText>
      </LinearGradient>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    // borderWidth: 3,
    marginHorizontal: 10,
    // height: 204,
    // width: 190,
    // padding: 10,
    borderRadius: 10,
    backgroundColor: color.bgColor,
  },
});
