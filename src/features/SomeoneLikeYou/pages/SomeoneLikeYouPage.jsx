import { StyleSheet, Image, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import { Header, NormalButton, RNButton, RNText } from '../../../components';
import { SomeoneLikeYouCard } from '../components';
import { FlatList } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import TwoHeart from '../../../assets/images/two_heart.png';
import mainApi from '../../../utils/MainApi';


export const SomeoneLikeYouPage = () => {
  const navigation = useNavigation()
  const [someoneLikeYou, setSomeoneLikeYou] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    SomeoneLikeYou(nextPage);
  };

  useEffect(() => {
    SomeoneLikeYou(1);
  }, [])

  const renderLoadMoreButton = () => {
    return (
      <TouchableOpacity
        onPress={handleLoadMore}
        style={{ alignItems: 'center' }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 2,
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 2,
            borderColor: color.dotColor,
          }}>
          <RNText style={{ color: color.dotColor, marginRight: 10 }}>
            View More
          </RNText>
          <Image source={TwoHeart} />
        </View>
      </TouchableOpacity>
    );
  };

  const SomeoneLikeYou = (page) => {
    mainApi.someoneLikeYou({
      page: page
    })
      .then((res) => {
        if (res?.status) {
          if (page === 1) {
            setSomeoneLikeYou(res?.data?.item);
          } else {
            setSomeoneLikeYou((prevStories) => [...prevStories, ...res?.data?.item]);
          }
        }
      })
      .catch((err) => {
        console.log(err, "<== errr");
      })
  }

  const handleShowDetails = (id) => {
    navigation.navigate('ProfileDetailsPage', { profileId: id });
  }

  return (
    <View style={styles.container}>
    <Header title={'Someone Like You'} isBorderLine rightIcon />
      <FlatList
        data={someoneLikeYou}
        renderItem={({ item }) => {
          return (
            <View style={{
              marginBottom:10
            }}>
              <SomeoneLikeYouCard
                DataList={item}
              />
              <View
                style={{
                  flexDirection: 'row',
                  marginHorizontal: 10,
                  marginVertical: 10,
                }}>
                <View style={{ flex: 1 }}>
                  <NormalButton onPress={() => {
                    handleShowDetails(item?.profile_id)
                  }}>Full Details</NormalButton>
                </View>
                <View style={{ flex: 1 }}>
                  <RNButton>Send Response</RNButton>
                </View>
              </View>
            </View>
          )
        }}
        ListFooterComponent={renderLoadMoreButton}

      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
});
