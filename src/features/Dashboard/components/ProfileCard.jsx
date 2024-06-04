import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {Icon, Image} from '@rneui/themed';
import {RNText} from '../../../components';
import {color} from '../../../theme';
import LinearGradient from 'react-native-linear-gradient';

export const ProfileCard = () => {
  return (
    <View style={style.container}>
      <LinearGradient
        colors={[color.linPink1, color.linPink2]}
        start={{x: 0.0, y: 1.0}}
        end={{x: 1.0, y: 1.0}}
        style={{
          padding: 6,
          borderRadius: 10,
        }}
        //   colors={[color.dotColor, color.dotColor2]}
      >
        <View style={{padding: 8, backgroundColor: color.bgColor}}>
          <Image
            source={{
              uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5a5uCP-n4teeW2SApcIqUrcQApev8ZVCJkA&usqp=CAU',
            }}
            style={{
              height: 160,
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
            Rahul Roy
          </RNText>
          <Icon
            name="check-decagram"
            type="material-community"
            color={color.green}
            style={{marginLeft: 4}}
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
          35 Years,5'3,Kolkata,West Bengal
        </RNText>
        <RNText
          size={10}
          fontWeight={500}
          style={{textAlign: 'center', backgroundColor: color.bgColor}}>
          Hindu,Bengali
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
