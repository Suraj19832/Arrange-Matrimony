import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { RNText } from '../../../components';
import { IMAGE_URL } from '../../../utils/urls';
import { color } from '../../../theme';
import { Icon } from '@rneui/themed';
import Logo from '../../../assets/icons/logo.png';
import moment from 'moment';
import * as Progress from 'react-native-progress';

export const SomeoneLikeYouCard = ({ DataList }) => {
  return (
    <View style={styles.container}>
      <Image
        // resizeMode="stretch"
        source={{
          // uri: 'https://farm4.staticflickr.com/3224/3081748027_0ee3d59fea_z_d.jpg',
          uri: DataList?.picture1,
        }}
        style={styles.imageStyle}
      />

      <Image source={Logo} style={styles.logoStyle} />

      <View style={styles.innerContainer}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <RNText size={18} fontWeight={600}>
              {DataList?.first_name} {DataList?.middle_name} {DataList?.last_name}
              </RNText>
              <Icon
                type="material-community"
                name="check-decagram"
                color={color.green}
                style={{ marginLeft: 8 }}
              />
            </View>
            <RNText size={14} fontWeight={600}>
            {DataList?.servicetype} {DataList?.business_type}
            </RNText>
            <RNText size={13} fontWeight={600}>
              Age : {DataList?.age}
            </RNText>
          </View>
          <View style={{}}>
            <RNText style={{ textAlign: 'center' }} fontWeight={600} size={12}>
            {moment(DataList?.add_date).format('DD.MM.YYYY')}
            </RNText>

            <View
              style={{
                backgroundColor: color.bgColor,
                paddingVertical: 8,
                paddingHorizontal: 8,
                marginTop: 8,
                alignItems: 'center',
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
    right: 4,
    top: 10,
    height: 60,
    width: 60,
    opacity: 0.5,
  },
});
