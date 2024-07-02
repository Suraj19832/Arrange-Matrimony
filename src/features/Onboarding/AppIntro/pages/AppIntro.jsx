import { ScrollView, StatusBar, Text, View } from 'react-native';
import React from 'react';
import WeddingImage from '../../../../assets/images/wedding_image.png';
import AppIntroSlider from 'react-native-app-intro-slider';
import { color } from '../../../../theme';
import { MartialStatus, SelectGender } from '../components';
import { useRef, useState } from 'react';
import { Icon } from '@rneui/themed';
import { Header, RNText } from '../../../../components';
import { useNavigation } from '@react-navigation/native';

export const AppIntro = () => {
  const navigation = useNavigation();
  const [pageNo, setPageNo] = useState(1);
  const introRef = useRef(null);
  const onSlideChange = () => {
    setPageNo(2);
    introRef.current?.goToSlide(1);
  };
  const slides = [
    {
      key: 1,
      item: <MartialStatus onPressNext={onSlideChange} />,
    },
    {
      key: 2,
      item: <SelectGender />,
    },
  ];
  const renderItem = ({ item }) => {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          marginHorizontal: 12,
        }}>
        {item.item}
      </View>
    );
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ flexGrow: 1 }}>
      <View style={{ flex: 1, backgroundColor: color.bgColor }}>
        <StatusBar backgroundColor={color.bgColor} barStyle={'dark-content'} />
        <View style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <View>
            <Icon
              type="material-community"
              name="chevron-left"
              size={34}
              color={color.dotColor}
              onPress={() => {
                if (pageNo == 2) {
                  setPageNo(1);
                  introRef.current?.goToSlide(0);
                }
                else {
                  navigation?.goBack()
                }
              }}              
            />
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              alignSelf: pageNo == 1 ? 'flex-end' : null,
              // marginTop: 10,
            }}>

            {/* {pageNo == 2 && (
              <Icon
                name="chevron-left"
                color={color.redColor}
                size={30}
                onPress={() => {
                  setPageNo(1);
                  introRef.current?.goToSlide(0);
                }}
              />
            )} */}
            <RNText
              style={{
                alignSelf: 'flex-end',
                marginHorizontal: 12,
                marginTop: 10,
              }}>
              {pageNo} of 2
            </RNText>
          </View>
        </View>
        <AppIntroSlider
          ref={introRef}
          data={slides}
          renderItem={renderItem}
          scrollEnabled={false}
          nestedScrollEnabled
          // onSlideChange={onSlideChange}
          dotStyle={{ backgroundColor: color.dotColorGrey }}
          activeDotStyle={{
            backgroundColor: color.dotColor,
            height: 9,
            width: 20,
          }}
        />
      </View>
    </ScrollView>
  );
};
