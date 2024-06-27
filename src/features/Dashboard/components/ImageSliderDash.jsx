import { View, Text } from 'react-native';
import React from 'react';
import { ImageSlider } from 'react-native-image-slider-banner';
import { color } from '../../../theme';

export const ImageSliderDash = ({ containerStyle, caroselImageStyle, images }) => {
  console.log(images, "<==============images");
  return (
    <View>
      <ImageSlider
        // data={[
        //   {
        //     img: 'https://t3.ftcdn.net/jpg/07/00/33/10/360_F_700331008_NwjUEptFhK6v2prX5ZhUvMIT72XaIhz5.jpg',
        //   },
        //   {
        //     img: 'https://images.news9live.com/wp-content/uploads/2024/02/2-1.jpg',
        //   },
        //   {
        //     img: 'https://media.weddingz.in/images/39dd22e95abab5159c4044b8c5239dbf/wedding-poses-and-pre-wedding-photography-poses-Indian-couple8.jpg',
        //   },
        // ]}
        data={images?.length > 0 ? images : [
          {
            img: 'https://t3.ftcdn.net/jpg/07/00/33/10/360_F_700331008_NwjUEptFhK6v2prX5ZhUvMIT72XaIhz5.jpg',
          },
          {
            img: 'https://images.news9live.com/wp-content/uploads/2024/02/2-1.jpg',
          },
          {
            img: 'https://media.weddingz.in/images/39dd22e95abab5159c4044b8c5239dbf/wedding-poses-and-pre-wedding-photography-poses-Indian-couple8.jpg',
          },
        ]}
        activeIndicatorStyle={{
          width: 20,
          height: 9,
          borderRadius: 20,
          backgroundColor: color.dotColor2,
        }}
        caroselImageContainerStyle={[
          {
            aspectRatio: 16 / 9,
          },
          { ...containerStyle },
        ]}
        caroselImageStyle={[{ ...caroselImageStyle }]}
        inActiveIndicatorStyle={{ backgroundColor: color.dotColorGrey }}
        autoPlay={true}
      // onItemChanged={item => console.log('item', item)}
      />
    </View>
  );
};
