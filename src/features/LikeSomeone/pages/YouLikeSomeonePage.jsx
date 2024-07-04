import { StyleSheet, Image, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import { Header, NormalButton, RNButton, RNText } from '../../../components';
import { FlatList } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import mainApi from '../../../utils/MainApi';
import { TouchableOpacity } from 'react-native';
import TwoHeart from '../../../assets/images/two_heart.png';
import { ProfileCard } from '../../../components/ProfileCard/ProfileCard';
import { Loader } from '../../../components/Loader/Loader';
import { NoDataFound } from '../../../components/NoDataFound/NoDataFound';


export const YouLikeSomeonePage = () => {
  const navigation = useNavigation();
  const [youLikeSomeone, setYouLikeSomeone] = useState([]);
  const [batchCount, setBatchCount] = useState(null);
  const [totalCount, setTotalCount] = useState(null);
  const [totalDataPrensent, setTotalDataPrensent] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [shortList, setShortList] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    YouLikeSomeOne(nextPage);
  };

  useEffect(() => {
    YouLikeSomeOne(1);
  }, [])

  const handleToggleLike = (customerId, isLiked) => {
    mainApi.profileLike({
      receiver_customer_id: customerId
    })
      .then((res) => {
        if (res?.status) {
          YouLikeSomeOne(1);
        }
      })
      .catch((err) => {
        console.log(err, "<-----err");
      });
  };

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

  const YouLikeSomeOne = (page) => {
    setLoading(true);
    mainApi.youLikeSomeone({
      page: page
    })
      .then((res) => {
        if (res?.status) {
          console.log(res?.data?.item,"<=== === ==== == ");
          setTotalCount(res?.data?.total_count)
          setBatchCount(res?.data?.batch_count)
          if (page === 1) {
            setYouLikeSomeone(res?.data?.item);
            setTotalDataPrensent(res?.data?.item.length)
          } else {
            setYouLikeSomeone(prevStories => {
              if (page === 1) {
                return res?.data?.item;
              } else {
                const updatedData = [...prevStories, ...res?.data?.item];
                setTotalDataPrensent(updatedData.length);
                console.log(updatedData.length, "updatedData.length");
                return updatedData;
              }
            });
            // setYouLikeSomeone((prevStories) => [...prevStories, ...res?.data?.item]);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err, "<== errr");
        setLoading(false);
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
          YouLikeSomeOne(currentPage);
        }
      })
      .catch((err) => {
        console.log(err);
      })
  }


  return (
    <View style={styles.container}>
      <Header title={'You Like Someone'}
        isBorderLine
        rightIcon
      />
      {loading == true ? (
        <Loader />
      ) : (
        <>
          {youLikeSomeone?.length > 0 ? (
            <FlatList
              data={youLikeSomeone}
              renderItem={({ item }) => {
                return (
                  <View style={{
                    marginBottom: 10
                  }}>
                    <ProfileCard
                      DataList={item}
                      onToggleLike={handleToggleLike}
                      isDate={true}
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
                        // flex: 1 
                        width: "60%"
                      }}>
                        <RNButton
                          onPress={() => {
                            // setShortList(!shortList)
                            HandleAddToShortList(item?.customer_id, item?.profile_shortlisted)
                          }}
                        >{item?.profile_shortlisted == "1" ? "Remove from Shortlist" : "Add to Shortlist"}</RNButton>
                      </View>
                    </View>
                  </View>
                )
              }}
              ListFooterComponent={
                renderLoadMoreButton
              }
            />
          ) : (
            <NoDataFound message={"No Data Found"} />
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
