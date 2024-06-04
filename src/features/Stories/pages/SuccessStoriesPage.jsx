import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {StoryHeaderText, SuccessStoryCard} from '../components';
import {Header, RNButton, RNText} from '../../../components';
import {color} from '../../../theme';
import TwoHeart from '../../../assets/images/two_heart.png';

export const SuccessStoriesPage = () => {
  const [showMore, setShowMore] = useState(false);
  const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const renderedData = showMore ? data : data.slice(0, 8);

  const handleLoadMore = () => {
    setShowMore(true);
  };

  const renderLoadMoreButton = () => {
    if (!showMore && renderedData.length % 8 === 0) {
      return (
        <TouchableOpacity
          onPress={handleLoadMore}
          style={{alignItems: 'center'}}>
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
            <RNText style={{color: color.dotColor, marginRight: 10}}>
              View More
            </RNText>
            <Image source={TwoHeart} />
          </View>
        </TouchableOpacity>
      );
    }
    return null;
  };
  useEffect(() => {
    return () => {
      setShowMore(false);
    };
  }, []);
  return (
    <View style={styles.container}>
      <Header />

      <FlatList
        data={renderedData}
        keyExtractor={item => item}
        stickyHeaderIndices={[0]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 20}}
        columnWrapperStyle={{
          gap: 12,
          paddingHorizontal: 10,
          paddingTop: 10,
        }}
        ListHeaderComponent={
          <StoryHeaderText title1="Success" title2="Stories" />
        }
        numColumns={2}
        // style={{marginHorizontal: 10}}
        renderItem={({item, index}) => (
          <SuccessStoryCard dataLength={10} index={index} />
        )}
        ListFooterComponent={renderLoadMoreButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: color.bgColor},
});
