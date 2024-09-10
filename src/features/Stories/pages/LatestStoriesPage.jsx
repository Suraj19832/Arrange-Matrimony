import { FlatList, StyleSheet, Image, TouchableOpacity, View, BackHandler, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { LatestStoriesCard, StoryHeaderText } from '../components';
import { color, fontFamilyRob } from '../../../theme';
import { Header, RNText } from '../../../components';
import TwoHeart from '../../../assets/images/two_heart.png';
import mainApi from '../../../utils/MainApi';
import { Loader } from '../../../components/Loader/Loader';
import { useNavigation } from '@react-navigation/native';


export const LatestStoriesPage = () => {
  const navigation = useNavigation();
  const [latestStories, setLatestStories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [batchCount, setBatchCount] = useState(null);
  const [totalCount, setTotalCount] = useState(null);
  const [totalDataPrensent, setTotalDataPrensent] = useState(null);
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

      <>
        {totalDataPrensent < totalCount ? (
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
                width: 130,
                justifyContent: 'center',
                height:36
              }}>
              {loading == true ? (
                <ActivityIndicator size={'small'} color={color.dotColor} />
              ) : (
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <RNText style={{color: color.dotColor, marginRight: 10}}>
                    View More
                  </RNText>
                  <Image source={TwoHeart} />
                </View>
              )}
            </View>
          </TouchableOpacity>
        ) : null}
      </>
    );
  };

  const LatestStoriesList = (page) => {
    setLoading(true);
    mainApi.latestStories({
      page: page
    })
      .then((res) => {
        if (res?.status) {
          setTotalCount(res?.data?.total_count)
          setBatchCount(res?.data?.batch_count)
          if (page === 1) {
            setLatestStories(res?.data?.item);
            setTotalDataPrensent(res?.data?.item.length)
          } else {
            setLatestStories(prevStories => {
              if (page === 1) {
                return res?.data?.item;
              } else {
                const updatedData = [...prevStories, ...res?.data?.item];
                setTotalDataPrensent(updatedData.length);
                console.log(updatedData.length, "updatedData.length");
                return updatedData;
              }
            });
            // setLatestStories((prevStories) => [...prevStories, ...res?.data?.item]);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err, "<== errr");
        setLoading(false);
      })
  }


  const handlePressed = () => {
    navigation.navigate("DrawerNavigation")
  }


  return (
    <View style={styles.container}>
      <Header
        onPress={handlePressed}
      />
        <FlatList
          data={latestStories}
          keyExtractor={item => item}
          contentContainerStyle={{ paddingBottom: 100 }}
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
