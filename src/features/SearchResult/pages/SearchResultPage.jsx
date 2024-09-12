import {
  StyleSheet,
  Image,
  TouchableOpacity,
  View,
  BackHandler,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {color} from '../../../theme';
import {Header, NormalButton, RNButton, RNText} from '../../../components';
import {SearchResultCard} from '../components';
import {FlatList} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import mainApi from '../../../utils/MainApi';
import {ProfileCard} from '../../../components/ProfileCard/ProfileCard';
import TwoHeart from '../../../assets/images/two_heart.png';
import {Loader} from '../../../components/Loader/Loader';
import {readData} from '../../../utils/utils';
import {appConfig} from '../../../config/Config';
import {NoDataFound} from '../../../components/NoDataFound/NoDataFound';
import { ProfileCardSearch } from '../../../components/ProfileCard/ProfileCardSearch';

export const SearchResultPage = ({route}) => {
  let searchResult = route?.params;
  const navigation = useNavigation();
  const [searchResults, setSearchResults] = useState([]);
  const [batchCount, setBatchCount] = useState(null);
  const [totalCount, setTotalCount] = useState(null);
  const [totalDataPrensent, setTotalDataPrensent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [shortList, setShortList] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  useEffect(() => {
    SearchResultsListing(1);
    console.log("lk")
  }, []);

  const handleLoadMore = () => {
    if (!isFetchingMore && totalDataPrensent < totalCount) {
      setIsFetchingMore(true);
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      SearchResultsListing(nextPage);
    }
  };

  async function SearchResultsListing(page) {
    setLoading(page === 1);
    const token = await readData('token');
    const myHeaders = new Headers();
    myHeaders.append('Authorization', `Bearer ${token}`);
    const formdata = new FormData();
    formdata.append('page', page);
    formdata.append('religion_id', searchResult?.data?.religion_id);
    formdata.append('caste_id', searchResult?.data?.caste_id);
    formdata.append('min_age', searchResult?.data?.min_age);
    formdata.append('max_age', searchResult?.data?.max_age);
    formdata.append(
      'profession',
      searchResult?.data?.profession.length > 0
        ? JSON.stringify(searchResult?.data?.profession)
        : '',
    );
    formdata.append('maritial_status', searchResult?.data?.maritial_status);
    const requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: formdata,
      redirect: 'follow',
    };

    fetch(`${appConfig.BASE_URL}user/search`, requestOptions)
      .then(response => response.json())
      .then(res => {
        if (res?.status === true) {
          console.log(res,">>>>>>>>>>>>>")
          setTotalCount(res?.data?.total_count);
          setBatchCount(res?.data?.batch_count);
          if (page === 1) {
            setSearchResults(res?.data?.items);
            setTotalDataPrensent(res?.data?.items?.length);
          } else {
            setSearchResults(prevStories => {
              const updatedData = [...prevStories, ...res?.data?.items];
              setTotalDataPrensent(updatedData?.length);
              return updatedData;
            });
          }
        }
        setLoading(false);
        setIsFetchingMore(false);
      })
      .catch(err => {
        console.log(err, '<--err');
        setLoading(false);
        setIsFetchingMore(false);
      });
  }

  const handleToggleLike = customerId => {
    mainApi
      .profileLike({
        receiver_customer_id: customerId,
      })
      .then(res => {
        if (res?.status) {
          SearchResultsListing(currentPage);
        }
      })
      .catch(err => {
        console.log(err, '<-----err');
      });
  };

  const handleShowDetails = id => {
    navigation.navigate('ProfileDetailsPage', {profileId: id});
  };

  const HandleAddToShortList = custId => {
    mainApi
      .profileShortList({
        shortlist_customer_id: custId,
      })
      .then(res => {
        if (res?.status) {
          SearchResultsListing(currentPage);
        }
      })
      .catch(err => {
        console.log(err);
      });
  };

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Header
        title={'Search Result'}
        isBorderLine
        onPress={() => {
          navigation.goBack();
        }}
      />
      {loading ? (
        <Loader />
      ) : (
        <>
          {totalCount == 0 ? (
            <NoDataFound message={'No Search Result Found'} />
          ) : (
            <FlatList
              data={searchResults}
              renderItem={({item}) => (
                <View style={{marginBottom: 10}}>
                  <ProfileCardSearch
                    DataList={item}
                    onToggleLike={handleToggleLike}
                  />
                  <View
                    style={{
                      flexDirection: 'row',
                      marginHorizontal: 10,
                      marginVertical: 10,
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <View style={{width: '40%'}}>
                      <NormalButton
                        onPress={() => {
                          handleShowDetails(item?.profile_id);
                        }}>
                        Full Details
                      </NormalButton>
                    </View>
                    <View style={{width: '60%'}}>
                      <RNButton
                        onPress={() => {
                          HandleAddToShortList(item?.customer_id);
                        }}>
                        {item?.profile_shortlisted == '1'
                          ? 'Remove from Shortlist'
                          : 'Add to Shortlist'}
                      </RNButton>
                    </View>
                  </View>
                </View>
              )}
              keyExtractor={(item, index) => index.toString()}
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.5}
              ListFooterComponent={
                isFetchingMore ? <Loader loadMore={true} /> : null
              }
            />
          )}
        </>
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
