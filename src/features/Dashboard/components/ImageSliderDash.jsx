import {View, Text} from 'react-native';
import React from 'react';
import {ImageSlider} from 'react-native-image-slider-banner';
import {color} from '../../../theme';

export const ImageSliderDash = ({containerStyle, caroselImageStyle, images}) => {
  console.log(images,"<==============images");
  return (
    <View>
      <ImageSlider
        // data={[
        //   {
        //     img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5a5uCP-n4teeW2SApcIqUrcQApev8ZVCJkA&usqp=CAU',
        //   },
        //   {
        //     img: 'https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-gra-130247647.jpg',
        //   },
        //   {
        //     img: 'https://cdn.pixabay.com/photo/2015/04/19/08/32/marguerite-729510__340.jpg',
        //   },
        // ]}
        data={images}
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
          {...containerStyle},
        ]}
        caroselImageStyle={[{...caroselImageStyle}]}
        inActiveIndicatorStyle={{backgroundColor: color.dotColorGrey}}
        autoPlay={true}
        // onItemChanged={item => console.log('item', item)}
      />
    </View>
  );
};
