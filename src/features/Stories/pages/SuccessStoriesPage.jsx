import {
  ActivityIndicator,
  BackHandler,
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
import mainApi from '../../../utils/MainApi';
import {Loader} from '../../../components/Loader/Loader';
import {useNavigation} from '@react-navigation/native';

export const SuccessStoriesPage = () => {
  const [succesStories, setSuccesStories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [batchCount, setBatchCount] = useState(null);
  const [totalCount, setTotalCount] = useState(null);
  const [totalDataPrensent, setTotalDataPrensent] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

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

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    SuccessStoriesList(nextPage);
  };

  useEffect(() => {
    SuccessStoriesList(1);
  }, []);

  useEffect(() => {
    setTotalDataPrensent(succesStories?.length);
  }, [succesStories]);

  const renderLoadMoreButton = () => {
    return (
      <>
        {totalDataPrensent < totalCount ? (
          <TouchableOpacity
            onPress={handleLoadMore}
            style={{alignItems: 'center', marginBottom: 70, marginTop: 10}}>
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
                height: 36,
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

  const SuccessStoriesList = page => {
    setLoading(true);
    mainApi
      .succesStories({
        page: page,
      })
      .then(res => {
        if (res?.status) {
          setTotalCount(res?.data?.total_count);
          setBatchCount(res?.data?.batch_count);
          if (page === 1) {
            setSuccesStories(res?.data?.item);
            setTotalDataPrensent(res?.data?.item.length);
          } else {
            
            // setSuccesStories(prevStories => {
            // if (page === 1) {
            //   return res?.data?.item;
            // } else {
            //   const updatedData = [...prevStories, ...res?.data?.item];
            //   setTotalDataPrensent(updatedData.length);
            //   console.log(updatedData.length, 'updatedData.length');
            //   return updatedData;
            // }
            // });
            setSuccesStories(prevStories => [
              ...prevStories,
              ...res?.data?.item,
            ]);
          }
        }
        setLoading(false);
      })
      .catch(err => {
        console.log(err, '<== errr');
        setLoading(false);
      });
  };

  const handleBack = () => {
    navigation.navigate('DrawerNavigation');
  };

  return (
    <View style={styles.container}>
      <Header onPress={handleBack} />
      <FlatList
        data={succesStories}
        keyExtractor={item => item?.id}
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
        renderItem={({item, index}) => {
          return <SuccessStoryCard dataLength={10} index={index} data={item} />;
        }}
        ListFooterComponent={renderLoadMoreButton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: color.bgColor},
});
