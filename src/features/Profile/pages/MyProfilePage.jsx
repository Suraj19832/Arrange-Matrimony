import { BackHandler, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import { Header, RNInput, RNText } from '../../../components';
import { IMAGE_URL } from '../../../utils/urls';
import { ImageSliderDash } from '../../Dashboard/components';
import { ProfileTextComponent } from '../components';
import mainApi from '../../../utils/MainApi';
import { Loader } from '../../../components/Loader/Loader';
import { useNavigation } from '@react-navigation/native';

// const profileData = [
//   {id: 1, text1: 'Profile Status', text2: 'Paid 1500'},
//   {
//     id: 2,
//     text1: 'Name',
//     text2: 'Chayanika Ghosh',
//   },
//   {id: 3, text1: 'Gurdian Name', text2: ''},
//   {id: 4, text1: 'Date Of Birth', text2: '02.02.2003'},
//   {id: 5, text1: 'Marital Status', text2: 'Unmarried'},
//   {id: 6, text1: 'Mother Tounge', text2: 'Bengali'},
//   {id: 7, text1: 'Qualification', text2: 'B.C.A Pass'},
//   {id: 8, text1: 'Service Type', text2: ''},
//   {id: 9, text1: 'Location', text2: 'Kolkata, West Bengal'},
//   {id: 10, text1: 'Religion', text2: 'Hindu'},
//   {id: 11, text1: 'Email', text2: 'xyz@gmail.com'},
//   {id: 12, text1: 'About Me', text2: ''},
// ];

export const MyProfilePage = () => {
  const navigation = useNavigation();
  const [profileData, setProfileData] = useState([]);
  const [image, setImage] = useState([]);
  const [showProfile, setShowProfile] = useState(false);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const backAction = () => {
      navigation.navigate('DrawerNavigation');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [navigation]);

  useEffect(() => {
    setLoading(true);
    mainApi.profile()
      .then((res) => {
        if (res?.status) {
          console.log(res?.data,"<======================");
          setProfileData(res?.data);
          setImage(res?.data?.pictures.map(url => ({ img: url })))
          setShowProfile(true)
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      })
  }, [])

  const handlePressed = () => {
    navigation.navigate("DrawerNavigation")
  }


  return (
    <View style={styles.container}>
      <Header 
      title={'My Profile'}
      onPress={handlePressed}
       />
      {loading == true ? (
        <Loader />
      ) : (
      <ScrollView
        showsVerticalScrollIndicator
        contentContainerStyle={{ paddingBottom: 100 }}>
        <View>
          <ImageSliderDash
            caroselImageStyle={{
              borderRadius: 1000,
              resizeMode: 'cover',
              height: 250,
              marginTop: 20
            }}
            containerStyle={{ aspectRatio: 16 / 12 }}
            images={image}
          />
          <ProfileTextComponent
            data={profileData}
          />
        </View>
      </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
});
