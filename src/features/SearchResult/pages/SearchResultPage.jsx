import { StyleSheet, Image, TouchableOpacity, View, BackHandler } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import { Header, NormalButton, RNButton, RNText } from '../../../components';
import { SearchResultCard } from '../components';
import { FlatList } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import mainApi from '../../../utils/MainApi';
import { ProfileCard } from '../../../components/ProfileCard/ProfileCard';
import TwoHeart from '../../../assets/images/two_heart.png';
import { Loader } from '../../../components/Loader/Loader';
import { readData } from '../../../utils/utils';
import { appConfig } from '../../../config/Config';
import { NoDataFound } from '../../../components/NoDataFound/NoDataFound';

export const SearchResultPage = ({ route }) => {
  let searchResult = route?.params
  const navigation = useNavigation()
  const [searchResults, setSearchResults] = useState([]);
  const [batchCount, setBatchCount] = useState(null);
  const [totalCount, setTotalCount] = useState(null);
  const [totalDataPrensent, setTotalDataPrensent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [shortList, setShortList] = useState(false);


  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    SearchResultsListing(nextPage);
  };

  useEffect(() => {
    SearchResultsListing(1);
  }, [])




  async function SearchResultsListing(page) {
    setLoading(true);
    const token = await readData("token");
    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${token}`);
    const formdata = new FormData();
    formdata.append("page", page);
    formdata.append("religion_id", searchResult?.data?.religion_id);
    formdata.append("caste_id", searchResult?.data?.caste_id);
    formdata.append("min_age", searchResult?.data?.min_age);
    formdata.append("max_age", searchResult?.data?.max_age);
    formdata.append("profession", searchResult?.data?.profession.length > 0 ? JSON.stringify(searchResult?.data?.profession) : "");
    console.log(formdata, "<=======FORMDATA");
    console.log(`${appConfig.BASE_URL}user/search`, "<=======FORMDATA");
    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: formdata,
      redirect: "follow"
    };

    fetch(`${appConfig.BASE_URL}user/search`, requestOptions)
      .then((response) => response.json())
      .then((res) => {
        console.log(res?.data?.items, "<------ ------ -------- --------- --------");
        console.log(res?.status, "<------ ------ -------- --------- --------");
        console.log(res, "<------ ------ -------- --------- --------");
        if (res?.status == true) {
          console.log("<------ ------ -------- --------- 1111111111111");
          setTotalCount(res?.data?.total_count)
          setBatchCount(res?.data?.batch_count)
          if (page === 1) {
            setSearchResults(res?.data?.items);
            setTotalDataPrensent(res?.data?.items?.length)
            console.log("<------ ------ -------- --------- 22222222222222");
          } else {
            console.log("<------ ------ -------- --------- 3333333333");
            setSearchResults(prevStories => {
              const updatedData = [...prevStories, ...res?.data?.items];
              setTotalDataPrensent(updatedData?.length);
              console.log(updatedData?.length, "updatedData.length");
              console.log("<------ ------ -------- --------- 44444444444444");
              return updatedData;
            });
            // setSomeoneLikeYou((prevStories) => [...prevStories, ...res?.data?.item]);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err, "<--err");
        setLoading(false);
        console.log("<------ ------ -------- --------- 555555555555555");
      });
  }

  const SearchResultsListing1 = (page) => {
    console.log({
      page: 1,
      caste_id: String(searchResult?.data?.caste_id),
      max_age: String(searchResult?.data?.max_age),
      min_age: String(searchResult?.data?.min_age),
      profession: JSON.stringify(searchResult?.data?.profession),
      religion_id: String(searchResult?.data?.religion_id)
    })
    setLoading(true);
    mainApi.searchProfileList({
      page: "1",
      caste_id: "1",
      max_age: "22",
      min_age: "30",
      profession: JSON.stringify(["Government", "Private"]),
      religion_id: "1"
    })
      .then((res) => {
        console.log(res?.data?.items, "<==========RES");
        if (res?.status) {
          setTotalCount(res?.data?.total_count)
          setBatchCount(res?.data?.batch_count)
          if (page === 1) {
            setSearchResults(res?.data?.items);
            setTotalDataPrensent(res?.data?.items?.length)
          } else {
            setSearchResults(prevStories => {
              if (page === 1) {
                return res?.data?.items;
              } else {
                const updatedData = [...prevStories, ...res?.data?.items];
                setTotalDataPrensent(updatedData?.length);
                console.log(updatedData?.length, "updatedData.length");
                return updatedData;
              }
            });
            // setSomeoneLikeYou((prevStories) => [...prevStories, ...res?.data?.item]);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err, "<--err");
        setLoading(false);
      })
  }

  const handleToggleLike = (customerId, isLiked) => {
    mainApi.profileLike({
      receiver_customer_id: customerId
    })
      .then((res) => {
        if (res?.status) {
          SearchResultsListing(currentPage);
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

  const handleShowDetails = (id) => {
    navigation.navigate('ProfileDetailsPage', { profileId: id });
  }

  const HandleAddToShortList = (custId, shortList) => {
    mainApi.profileShortList({
      shortlist_customer_id: custId
    })
      .then((res) => {
        if (res?.status) {
          SearchResultsListing(currentPage);
        }
      })
      .catch((err) => {
        console.log(err);
      })
  }

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [navigation]);


  return (
    <View style={styles.container}>
      <Header title={'Search Result'} isBorderLine
        onPress={() => {
          navigation.goBack()
        }}
      />
      {loading == true ? (
        <Loader />
      ) : (
        <>
          {totalCount == 0 ? (
            <NoDataFound message={"No Search Result Found"} />
          ) : (
            <FlatList
              data={searchResults}
              renderItem={({ item }) => {
                console.log(item, "<============= ITEMSSSSSSSSSSSSSSS");
                return (
                  <View style={{
                    marginBottom: 10
                  }}>
                    <ProfileCard
                      DataList={item}
                      onToggleLike={handleToggleLike}
                    />
                    <View
                      style={{
                        flexDirection: 'row',
                        marginHorizontal: 10,
                        marginVertical: 10,
                        justifyContent: "space-between",
                        alignItems: "center"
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
                            HandleAddToShortList(item?.customer_id, item?.profile_shortlisted)
                          }}
                        >{item?.profile_shortlisted == "1" ? "Remove from Shortlist" : "Add to Shortlist"}</RNButton>
                      </View>
                    </View>
                  </View>
                )
              }}

              ListFooterComponent={renderLoadMoreButton}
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
