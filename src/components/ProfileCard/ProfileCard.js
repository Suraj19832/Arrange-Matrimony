import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { RNText } from '../../components';
import { IMAGE_URL } from '../../utils/urls';
import { color } from '../../theme';
import { Icon } from '@rneui/themed';
import Logo from '../../assets/icons/logo.png';
import moment from 'moment';
import * as Progress from 'react-native-progress';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import mainApi from '../../utils/MainApi';


export const ProfileCard = ({ DataList, onToggleLike }) => {
  const [like, setLike] = useState(false);
  const [shortList, setShortList] = useState(false);
  console.log(DataList, "<==========DataList");
  // useEffect(() => {
  //   if (DataList?.profile_liked == 1) {
  //     setLike(true)
  //   }
  //   else {
  //     setLike(false)
  //   }
  //   setLike
  // }, [])

  // const HandleToggleLike = () => {
  //   setLike(!like);
  //   mainApi.profileLike({
  //     receiver_customer_id: DataList?.customer_id
  //   })
  //     .then((res) => {
  //       console.log(res,"<========res")
  //       if (res?.status) {
  //         if (res?.data == "like") {
  //           setLike(true);
  //         }
  //         else {
  //           setLike(false)
  //         }
  //       }
  //     })
  //     .catch((err) => {
  //       console.log(err, "<-----err");
  //     })
  //   console.log(encodeURI(DataList?.picture1), "<=======");
  // }

  const HandleToggleLike = () => {
    onToggleLike(DataList?.customer_id, DataList?.profile_liked === "0");
  };

  const HandleToggleShortList = () => {
    setShortList(!shortList)
  }

  return (
    <View style={styles.container}>
      <Image
        // resizeMode="stretch"
        source={{
          uri: encodeURI(DataList?.picture1),
        }}
        style={styles.imageStyle}
      />

      <Image source={Logo} style={styles.logoStyle} />
      <View style={styles.likeView}>
        <Ionicons
          onPress={HandleToggleLike}
          name={DataList?.profile_liked ? DataList?.profile_liked == 1 ? 'heart-sharp' : 'heart-outline' : 'heart-sharp'}
          size={25}
          color={color.dotColor}
        />
      </View>

      <View style={styles.innerContainer}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{
            width: "60%",
            flexWrap: "wrap",
          }}>
            <View style={{ flexDirection: 'row' }}>
              <RNText size={18} fontWeight={600}>
                {DataList?.first_name} {DataList?.middle_name} {DataList?.last_name}
              </RNText>
              <Icon
                type="material-community"
                name="check-decagram"
                color={color.green}
                style={{ marginLeft: 8 }}
                size={32}
              />
            </View>
            <RNText size={14} fontWeight={600}>
              {DataList?.servicetype} {DataList?.business_type}
            </RNText>
            <RNText size={13} fontWeight={600}>
              Age : {DataList?.age} Years
            </RNText>
          </View>
          <View style={{
            width: "35%"
          }}>
            <RNText style={{ textAlign: 'right', marginBottom: 10 }} fontWeight={600} size={12}>
              {DataList?.add_date ? moment(DataList?.add_date).format('DD.MM.YYYY') : ""}
            </RNText>

            <View
              style={{
                backgroundColor: color.bgColor,
                paddingVertical: 8,
                paddingHorizontal: 8,
                marginTop: 8,
                alignItems: 'center',
                borderRadius: 5
              }}>
              <RNText size={10}>Probablity 95%</RNText>
              <Progress.Bar
                width={100}
                height={1}
                borderRadius={10}
                progress={0.9}
                color={color.dotColor}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
  },
  imageStyle: {
    aspectRatio: 1 / 1,
    width: '100%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  innerContainer: {
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    backgroundColor: color.yellow70,
    opacity: 0.7,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  logoStyle: {
    position: 'absolute',
    left: 10,
    top: 10,
    height: 60,
    width: 60,
    opacity: 0.5,
  },
  likeView: {
    position: 'absolute',
    right: 10,
    top: 10,
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: color.bgColor,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  shortlistView: {
    position: 'absolute',
    right: 10,
    bottom: 110,
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: color.bgColor,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  }
});
