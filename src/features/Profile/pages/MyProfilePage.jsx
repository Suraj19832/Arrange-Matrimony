import {
  BackHandler,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {color} from '../../../theme';
import {Header, RNInput, RNText} from '../../../components';
import {IMAGE_URL} from '../../../utils/urls';
import {ImageSliderDash} from '../../Dashboard/components';
import {ProfileTextComponent} from '../components';
import mainApi from '../../../utils/MainApi';
import {Loader} from '../../../components/Loader/Loader';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
      backAction,
    );

    return () => backHandler.remove();
  }, [navigation]);

  useEffect(() => {
    setLoading(true);
    mainApi
      .profile()
      .then(res => {
        if (res?.status) {
          console.log(res?.data, '<======================');
          setProfileData(res?.data);
          setImage(res?.data?.pictures.map(url => ({img: url})));
          setShowProfile(true);
        }
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const handlePressed = async () => {
    try {
      const value = await AsyncStorage.getItem('label');
      console.log(value,"value of navigation=================>>>>>>>>>>>>")
      if (value === 'bottomTab') {
        navigation.navigate('DrawerNavigation');
      } else if(value === "drawerTab"){
        navigation.navigate('BottomNavigation');
      }else{
        navigation.goBack()
      }
    } catch (error) {
      console.error('Unable to navigate : ', error);
    }
  };

  return (
    <View style={styles.container}>
      <Header title={'My Profile'} onPress={handlePressed} />
      {loading == true ? (
        <Loader />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator
          contentContainerStyle={{paddingBottom: 100}}>
          <View>
            <ImageSliderDash
              caroselImageStyle={{
                borderRadius: 1000,
                resizeMode: 'cover',
                height: 250,
                marginTop: 20,
              }}
              containerStyle={{aspectRatio: 16 / 12}}
              images={image}
            />
            <ProfileTextComponent data={profileData} />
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
