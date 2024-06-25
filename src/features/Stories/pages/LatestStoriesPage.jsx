import {FlatList, StyleSheet, Image, TouchableOpacity, View} from 'react-native';
import React, { useEffect, useState } from 'react';
import {LatestStoriesCard, StoryHeaderText} from '../components';
import {color, fontFamilyRob} from '../../../theme';
import {Header, RNText} from '../../../components';
import TwoHeart from '../../../assets/images/two_heart.png';
import mainApi from '../../../utils/MainApi';


export const LatestStoriesPage = () => {
  const [latestStories, setLatestStories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    LatestStoriesList(nextPage);
  };

  useEffect(() => {
    LatestStoriesList(1);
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

  const LatestStoriesList = (page) => {
    mainApi.latestStories({
      page: page
    })
      .then((res) => {
        if (res?.status) {
          if (page === 1) {
            setLatestStories(res?.data?.item);
          } else {
            setLatestStories((prevStories) => [...prevStories, ...res?.data?.item]);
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
        data={latestStories}
        keyExtractor={item => item}
        contentContainerStyle={{paddingBottom: 100}}
        showsVerticalScrollIndicator
        stickyHeaderIndices={[0]}
        ListHeaderComponent={
          <StoryHeaderText title1="Latest" title2="Stories" />
        }
        renderItem={({ item, index }) => (
          <LatestStoriesCard index={index} data={item} />
        )}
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
