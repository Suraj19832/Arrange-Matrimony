import { StyleSheet, Image, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import { Header, NormalButton, RNButton, RNText } from '../../../components';
import { FlatList } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import TwoHeart from '../../../assets/images/two_heart.png';
import mainApi from '../../../utils/MainApi';
import { ProfileCard } from '../../../components/ProfileCard/ProfileCard';
import { Loader } from '../../../components/Loader/Loader';
import { NoDataFound } from '../../../components/NoDataFound/NoDataFound';

export const ShortListPage = () => {
  const navigation = useNavigation()
  const [shortList, setShortList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [shortListRemove, setShortListRemove] = useState(false);
  const [batchCount, setBatchCount] = useState(null);
  const [totalCount, setTotalCount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [totalDataPrensent, setTotalDataPrensent] = useState(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  const handleLoadMore = () => {
    if (!isFetchingMore && totalDataPrensent < totalCount) {
      setIsFetchingMore(true);
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      ShortList(nextPage);
    }
  };
  useEffect(() => {
    ShortList(1);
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
              }}>
              <RNText style={{ color: color.dotColor, marginRight: 10 }}>
                View More
              </RNText>
              <Image source={TwoHeart} />
            </View>
          </TouchableOpacity>
        ) : null}
      </>

    );
  };

  const ShortList = (page) => {
    setLoading(page === 1);
    mainApi.shortList({
      page: page
    })
      .then((res) => {
        // if (res?.status) {
        //   setTotalCount(res?.data?.total_count)
        //   setBatchCount(res?.data?.batch_count)
        //   if (page == 1) {
        //     setShortList(res?.data?.item);
        //     setTotalDataPrensent(res?.data?.item.length)
        //   } else {
        //     setShortList(prevStories => {
        //       if (page === 1) {
        //         return res?.data?.item;
        //       } else {
        //         const updatedData = [...prevStories, ...res?.data?.item];
        //         setTotalDataPrensent(updatedData.length);
        //         console.log(updatedData.length, "updatedData.length");
        //         return updatedData;
        //       }
        //     });
        //     // setShortList((prevStories) => [...prevStories, ...res?.data?.item]);
        //   }
        // }
        if (res?.status) {
          console.log(res?.data?.item, "<=== === ==== == ");
          setTotalCount(res?.data?.total_count);
          setBatchCount(res?.data?.batch_count);
          if (page === 1) {
            setShortList(res?.data?.item);
            setTotalDataPrensent(res?.data?.item.length);
          } else {
            setShortList(prevStories => {
              const updatedData = [...prevStories, ...res?.data?.item];
              setTotalDataPrensent(updatedData.length);
              console.log(updatedData.length, "updatedData.length");
              return updatedData;
            });
          }
        }
        setLoading(false);
        setIsFetchingMore(false)
      })
      .catch((err) => {
        console.log(err, "<== errr");
        setLoading(false);
        setIsFetchingMore(false)
      })
  }



  const handleShowDetails = (id) => {
    navigation.navigate('ProfileDetailsPage', { profileId: id });
  }

  const HandleAddToShortList = (custId, shortList) => {
    mainApi.profileShortList({
      shortlist_customer_id: custId
    })
      .then((res) => {
        if (res?.status) {
          ShortList(currentPage);
        }
      })
      .catch((err) => {
        console.log(err);
      })
  }


  const handleToggleLike = (customerId, isLiked) => {
    mainApi.profileLike({
      receiver_customer_id: customerId
    })
      .then((res) => {
        if (res?.status) {
          ShortList(currentPage);
        }
      })
      .catch((err) => {
        console.log(err, "<-----err");
      });
  };


  return (
    <View style={styles.container}>
      <Header title={'Shortlist'} isBorderLine likeIcon />
      {loading == true ? (
        <Loader />
      ) : (
        <>
          {shortList?.length > 0 ? (
            <FlatList
              style={{
                paddingHorizontal: 5
              }}
              data={shortList}
              renderItem={({ item }) => {
                return (
                  <View style={{
                    marginBottom: 10
                  }}>
                    <ProfileCard
                      DataList={item}
                      isDate={true}
                      onToggleLike={handleToggleLike}
                    />
                    <View
                      style={{
                        flexDirection: 'row',
                        marginHorizontal: 15,
                        marginVertical: 10,
                        justifyContent: "space-between"
                      }}>
                      <View style={{
                        // flex: 1 
                        width: "40%"
                      }}>
                        <NormalButton onPress={() => {
                          handleShowDetails(item?.profile_id)
                        }}>Full Details</NormalButton>
                      </View>
                      <View style={{
                        //  flex: 1
                        width: "60%"
                      }}>
                        <RNButton
                          onPress={() => {
                            // setShortList(!shortList)
                            HandleAddToShortList(item?.customer_id, item?.profile_shortlisted)
                          }}
                        >{item?.profile_shortlisted ? item?.profile_shortlisted == "1" ? "Remove from Shortlist" : "Add to Shortlist" : "Remove from Shortlist"}</RNButton>
                      </View>
                    </View>
                  </View>
                )
              }}
              keyExtractor={(item, index) => index.toString()}
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.5}
              ListFooterComponent={isFetchingMore ? <Loader loadMore={true} /> : null}
            />
          ) : (
            <NoDataFound message={"No Shortlists Found"} />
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
