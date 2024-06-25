import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { StoryHeaderText, SuccessStoryCard } from '../components';
import { Header, RNButton, RNText } from '../../../components';
import { color } from '../../../theme';
import TwoHeart from '../../../assets/images/two_heart.png';
import mainApi from '../../../utils/MainApi';

export const SuccessStoriesPage = () => {
  const [succesStories, setSuccesStories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    SuccessStoriesList(nextPage);
  };

  useEffect(() => {
    SuccessStoriesList(1);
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

  const SuccessStoriesList = (page) => {
    mainApi.succesStories({
      page: page
    })
      .then((res) => {
        if (res?.status) {
          if (page === 1) {
            setSuccesStories(res?.data?.item);
          } else {
            setSuccesStories((prevStories) => [...prevStories, ...res?.data?.item]);
          }
        }
      })
      .catch((err) => {
        console.log(err, "<== errr");
      })
  }


  return (
    <View style={styles.container}>
      <Header />

      <FlatList
        data={succesStories}
        keyExtractor={item => item}
        stickyHeaderIndices={[0]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        columnWrapperStyle={{
          gap: 12,
          paddingHorizontal: 10,
          paddingTop: 10,
        }}
        ListHeaderComponent={
          <StoryHeaderText title1="Success" title2="Stories" />
        }
        numColumns={2}
        renderItem={({ item, index }) => (
          <SuccessStoryCard dataLength={10} index={index} data={item} />
        )}
        ListFooterComponent={renderLoadMoreButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: color.bgColor },
});
