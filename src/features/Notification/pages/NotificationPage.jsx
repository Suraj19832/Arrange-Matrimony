import { FlatList, ImageBackground, StyleSheet, Image, Text, TouchableOpacity, View, SectionList } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import MarriageBro from '../../../assets/images/marriage_bg.png';
import { Header, RNText } from '../../../components';
import { NotificationCard } from '../components';
import moment from 'moment';
import mainApi from '../../../utils/MainApi';
import TwoHeart from '../../../assets/images/two_heart.png';
import { Loader } from '../../../components/Loader/Loader';
import { useNavigation } from '@react-navigation/native';
import { NoDataFound } from '../../../components/NoDataFound/NoDataFound';


export const NotificationPage = ({ }) => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [dateFor, setdateFor] = useState(moment(new Date()).format('YYYY-MM-DD'));
  const [currentPage, setCurrentPage] = useState(1);
  const [batchCount, setBatchCount] = useState(null);
  const [totalCount, setTotalCount] = useState(null);
  const [totalPage, setTotalPage] = useState(null);
  const [totalDataPrensent, setTotalDataPrensent] = useState(null);


  useEffect(() => {
    const focusListener = navigation.addListener("focus", () => {
      mainApi.notioficationSeen()
        .then((res) => {
          if (res?.status) {
            console.log(res);
          }
        })
        .catch((err) => {
          console.log(err);
        })
    });
    return focusListener;
  }, [navigation]);

  useEffect(() => {
    setLoading(true);
    fetchNotifications(currentPage);
  }, [currentPage]);

  const fetchNotifications = (currentPage) => {
    mainApi.notioficationListing({
      page: currentPage,
    })
      .then((result) => {
        if (result.status) {
          setTotalCount(result?.data?.total_count)
          setNotifications((prevNotifications) => {
            const newNotifications = { ...prevNotifications };

            Object.keys(result.data.item).forEach((date) => {
              if (newNotifications[date]) {
                newNotifications[date] = [...newNotifications[date], ...result.data.item[date]];
              } else {
                newNotifications[date] = result.data.item[date];
              }
            });

            return newNotifications;
          });

          setHasMore(result.data.batch_count * 10 < parseInt(result.data.total_count, 10));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      })
  };

  const handleLoadMore = () => {
    if (hasMore) {
      setLoading(true)
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const formatDate = (dateString) => {
    const date = moment(dateString, 'YYYY-MM-DD');
    if (date.isSame(moment(), 'day')) {
      return 'Today';
    } else if (date.isSame(moment().subtract(1, 'day'), 'day')) {
      return 'Yesterday';
    } else {
      return date.format('MMMM DD, YYYY');
    }
  };


  const sections = Object.keys(notifications).map((date) => ({
    title: formatDate(date),
    data: notifications[date],
  }));


  const renderLoadMoreButton = () => {
    return (
      <>
        {hasMore ? (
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



  return (
    <ImageBackground
      source={MarriageBro}
      style={{ height: '100%', backgroundColor: color.bgColor }}>
      <Header title={'Notifications'} isBorderLine />
      {loading == true ? (
        <Loader />
      ) : (
        <>
          {totalCount == 0 ? (
            <NoDataFound message={"No Notification Found"} />
          ) : (
            <FlatList
              data={["1"]}
              keyExtractor={(item, index) => item.type === 'header' ? `header-${index}` : item.id ? item?.id?.toString() : index?.toString()}
              renderItem={({ item }) => (
                <View>
                  {/* <FlatList
                data={notifications}
                keyExtractor={(item, index) => item?.id?.toString()}
                renderItem={({ item }) =>
                (
                  // <NotificationItem title={notification.title} />
                  <NotificationCard data={item} />
                )
                  // {
                  //   if (item.type === 'header') {
                  //     return (
                  //       <RNText fontWeight={600} size={13} style={{ paddingLeft: 10 }}>
                  //         {item.date}
                  //       </RNText>
                  //     );
                  //   } else {
                  //     return (
                  //       <NotificationCard data={item} />
                  //     );
                  //   }
                  // }
                }
                ListFooterComponent={renderLoadMoreButton}
              /> */}

                  <SectionList
                    sections={sections}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                      <NotificationCard data={item} />
                    )}
                    renderSectionHeader={({ section: { title } }) => (
                      <View>
                        <Text style={{
                          fontWeight: 'bold',
                          color: color.textBlackColor,
                          paddingHorizontal: 20,
                          paddingVertical: 5,
                          fontSize: 18
                        }}>{title}</Text>
                      </View>
                    )}
                    ListFooterComponent={renderLoadMoreButton}
                  />
                </View>
              )}
            />
          )}
        </>
      )}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: color.bgColor },
});
