import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Icon, Image } from '@rneui/themed';
import { RNText } from '../../../components';
import { color } from '../../../theme';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import user from "../../../assets/images/exist_user.png"

export const ProfileCard = ({ data, onToggleLike, ShowDetails }) => {
  const navigation = useNavigation();
  const [like, setLike] = useState(false);
  const [shortList, setShortList] = useState(false);
  useEffect(() => {
    if (data?.profile_liked == 1) {
      setLike(true)
    }
    else if(data?.profile_liked == 0) {
      setLike(false)
    }
    else{
      setLike(true)
    }
  }, [])
  const HandleToggleLike = () => {
    onToggleLike(data?.customer_id, data?.profile_liked === "0");
    setLike(!like)
  };

  return (
    <TouchableOpacity style={style.container}
      onPress={ShowDetails}
    >
      <LinearGradient
        colors={[color.linPink1, color.linPink2]}
        start={{ x: 0.0, y: 0.0 }}
        end={{ x: 1.0, y: 1.0 }}
        style={{
          padding: 6,
          borderRadius: 10,
        }}
      //   colors={[color.dotColor, color.dotColor2]}
      >
        <View style={{ padding: 8, backgroundColor: color.bgColor, borderTopRightRadius: 10, borderTopLeftRadius: 10 }}>
          <Image
            // resizeMode={data?.picture1 != "" ? 'stretch' : "contain"}
            source={data?.picture1 != "" ? {
              uri: data?.picture1,
            } :
              user
            }
            style={{
              height: 160,
              // objectFit: "contain",
              aspectRatio: 12 / 9,
              borderTopRightRadius: 10,
              borderTopLeftRadius: 10,
            }}
          />
        </View>
        <View style={style.likeView}>
          <Ionicons
            onPress={HandleToggleLike}
            // name={data?.profile_liked ? data?.profile_liked == 1 ? 'heart-sharp' : 'heart-outline' : 'heart-sharp'}
            name={like ? 'heart-sharp' : 'heart-outline'}
            size={25}
            color={color.dotColor}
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
          {data?.mode == "offline" && (
            <Icon
              name="check-decagram"
              type="material-community"
              color={color.green}
              style={{ marginLeft: 4 }}
            />
          )}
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
          {data?.age ? `${data?.age} Years,` : ""} {data?.state_name ? `${data?.state_name}` : ""}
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
          {data?.religion_name ? `${data?.religion_name},` : ""}{data?.mother_tongue}
        </RNText>
      </LinearGradient>
    </TouchableOpacity>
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
  likeView: {
    position: 'absolute',
    right: 20,
    top: 20,
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: color.bgColor,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
});
