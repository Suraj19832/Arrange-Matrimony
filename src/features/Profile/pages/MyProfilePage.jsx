import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {color} from '../../../theme';
import {Header, RNInput, RNText} from '../../../components';
import {IMAGE_URL} from '../../../utils/urls';
import {ImageSliderDash} from '../../Dashboard/components';
import {ProfileTextComponent} from '../components';

const profileData = [
  {id: 1, text1: 'Profile Status', text2: 'Paid 1500'},
  {
    id: 2,
    text1: 'Name',
    text2: 'Chayanika Ghosh',
  },
  {id: 3, text1: 'Gurdian Name', text2: ''},
  {id: 4, text1: 'Date Of Birth', text2: '02.02.2003'},
  {id: 5, text1: 'Marital Status', text2: 'Unmarried'},
  {id: 6, text1: 'Mother Tounge', text2: 'Bengali'},
  {id: 7, text1: 'Qualification', text2: 'B.C.A Pass'},
  {id: 8, text1: 'Service Type', text2: ''},
  {id: 9, text1: 'Location', text2: 'Kolkata, West Bengal'},
  {id: 10, text1: 'Religion', text2: 'Hindu'},
  {id: 11, text1: 'Email', text2: 'xyz@gmail.com'},
  {id: 12, text1: 'About Me', text2: ''},
];

export const MyProfilePage = () => {
  return (
    <View style={styles.container}>
      <Header title={'My Profile'} />
      <ScrollView
        showsVerticalScrollIndicator
        contentContainerStyle={{paddingBottom: 10}}>
        <View>
          <ImageSliderDash
            caroselImageStyle={{
              borderRadius: 1000,
              //   marginVertical: 10,
              resizeMode: 'cover',
            }}
            containerStyle={{aspectRatio: 16 / 12}}
          />
          {profileData?.map((item, index) => {
            return (
              <ProfileTextComponent
                key={item.id}
                text1={item.text1}
                text2={item.text2}
                showIcon={item.text1 === 'Profile Status'}
              />
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
});
