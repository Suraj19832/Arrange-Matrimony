import {Image, StyleSheet, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {RNText} from '../../components';
import {color} from '../../theme';
import {Icon} from '@rneui/themed';
import Logo from '../../assets/icons/logo.png';
import moment from 'moment';
import * as Progress from 'react-native-progress';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {FirstLetterUppercase} from '../../utils/utils';
import {ImageSlider} from 'react-native-image-slider-banner';

export const ProfileCardSearch = ({
  DataList,
  onToggleLike,
  isDate,
  officeTag,
}) => {
  const [like, setLike] = useState(false);
  const picture1 = DataList?.picture1;
  const picture2 = DataList?.picture2;
  const picture3 = DataList?.picture3;
  useEffect(() => {
    if (DataList?.profile_liked == 1) {
      setLike(true);
    } else if (DataList?.profile_liked == 0) {
      setLike(false);
    } else {
      setLike(true);
    }
  }, []);

  const HandleToggleLike = () => {
    onToggleLike(DataList?.customer_id, DataList?.profile_liked === '0');
    setLike(!like);
  };

  return (
    <View style={styles.container}>
    
        <ImageSlider
          data={[
            {
              img: picture1,
            },
            {
              img: picture2,
            },
            {
              img: picture3,
            },
          ]}
          // activeIndicatorStyle={{
          //   width: 20,
          //   height: 9,
          //   borderRadius: 20,
          //   backgroundColor: color.dotColor2,
          // }}
          showIndicator={false}
          caroselImageContainerStyle={[
            {
              aspectRatio: 16 / 9,
            },
            {aspectRatio: 16 / 12, height: 320},
          ]}
          caroselImageStyle={[{resizeMode: 'cover', height: 350}]}
          inActiveIndicatorStyle={{backgroundColor: color.dotColorGrey}}
          // autoPlay={true}
          closeIconColor='black'
        />


      <Image source={Logo} style={styles.logoStyle} />
      <View style={styles.likeView}>
        <Ionicons
          onPress={HandleToggleLike}
          name={like ? 'heart-sharp' : 'heart-outline'}
          size={25}
          color={color.dotColor}
        />
      </View>

      <View style={styles.innerContainer}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <View
            style={{
              width: '55%',
              flexWrap: 'wrap',
            }}>
            <View style={{flexDirection: 'row'}}>
              <RNText
                size={18}
                fontWeight={600}>
                {FirstLetterUppercase(DataList?.first_name)}{' '}
                {FirstLetterUppercase(DataList?.middle_name)}{' '}
                {FirstLetterUppercase(DataList?.last_name)}
              </RNText>
              {DataList?.mode == 'offline' && (
                <Icon
                  name="check-decagram"
                  type="material-community"
                  color={color.green}
                  style={{marginLeft: 5}}
                />
              )}
            </View>
            {!officeTag && (
              <View>
                <RNText size={13} fontWeight={600}>
                  Customer Id: {DataList?.customer_id}
                </RNText>
                <RNText size={14} fontWeight={600}>
                  {DataList?.servicetype} {DataList?.business_type}
                </RNText>
                <RNText size={13} fontWeight={600}>
                  Age : {DataList?.age ? `${DataList?.age} Years` : ''}
                </RNText>
              </View>
            )}
          </View>
          <View
            style={{
              width: '35%',
            }}>
            {isDate == true ? (
              <RNText
                style={{textAlign: 'right', marginBottom: 10}}
                fontWeight={600}
                size={12}>
                {DataList?.add_date
                  ? moment(DataList?.add_date).format('DD.MM.YYYY')
                  : ''}
              </RNText>
            ) : null}
            {DataList?.probability != null ? (
              <View
                style={{
                  backgroundColor: color.bgColor,
                  opacity: 1,
                  paddingVertical: 8,
                  paddingHorizontal: 8,
                  paddingBottom: 10,
                  marginTop: isDate == true ? 8 : 30,
                  alignItems: 'center',
                  borderRadius: 5,
                }}>
                <RNText size={10}>Probablity {DataList?.probability}%</RNText>
                <Progress.Bar
                  width={100}
                  height={1}
                  borderRadius={10}
                  progress={DataList?.probability / 100}
                  color={color.dotColor}
                />
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 15,
  },
  imageStyle: {
    aspectRatio: 1 / 1,
    width: '100%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  imageStyless: {
    width: '100%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    objectFit: 'contain',
  },
  innerContainer: {
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    backgroundColor: color.yellow70,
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
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shortlistView: {
    position: 'absolute',
    right: 10,
    bottom: 110,
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: color.bgColor,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
