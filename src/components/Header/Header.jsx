import React from 'react';
import { Icon } from '@rneui/themed';
import { StyleSheet, View, Image } from 'react-native';
import { color, fontFamilyRob } from '../../theme';
import { useNavigation } from '@react-navigation/native';
import { RNText } from '../Text/RNText';
import hrtCart from '../../assets/images/cart_heart.png';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Foundation from 'react-native-vector-icons/Foundation';


export const Header = ({ onPress, title, isBorderLine = false, rightIcon, likeIcon }) => {
  const navigation = useNavigation();
  return (
    <View
      style={[
        style.container,
        isBorderLine && {
          borderBottomWidth: 0.5,
          borderBottomColor: color.redColor,
        },
        rightIcon || likeIcon ? {
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center"
        } : null
      ]}>
      <View style={style.innerContainer}>
        {onPress ? (
          <Icon
            type="material-community"
            name="chevron-left"
            size={34}
            color={color.dotColor}
            onPress={onPress}
          />
        ) : (
          <Icon
            type="material-community"
            name="chevron-left"
            size={34}
            color={color.dotColor}
            onPress={() => navigation?.goBack()}
          />
        )}
        <RNText style={style.textStyle}>{title}</RNText>
      </View>
      {rightIcon && (
        <View>
          <MaterialCommunityIcons
            name="bookmark-check"
            size={30}
            color={color.dotColor}
            style={{ marginRight: 15 }}
            onPress={() => {
              navigation.navigate("ShortListPage", { screenName: "ShortListPage" });
            }}
          />
          {/* <Image
            source={hrtCart}
            style={{
              width: 30,
              height: 30,
              marginRight: 15
            }}
          /> */}
        </View>
      )}
      {likeIcon && (
        <View>
          <Foundation
            name="heart"
            size={30}
            color={color.dotColor}
            style={{ marginRight: 15 }}
            onPress={() => {
              navigation.navigate("YouLikeSomeone", { screenName: "YouLikeSomeone" });
            }}
          />
          {/* <Image
            source={hrtCart}
            style={{
              width: 30,
              height: 30,
              marginRight: 15
            }}
          /> */}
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
    fontFamily: fontFamilyRob[500],
    fontSize: 18,
    color: color.dotColor,
  },
});
