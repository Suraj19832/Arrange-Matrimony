import { FlatList, ImageBackground, StyleSheet, Image, Text, View, SectionList } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import MarriageBro from '../../../assets/images/marriage_bg.png';
import { Header, RNText } from '../../../components';
import { NotificationCard } from '../components';
import moment from 'moment';
import mainApi from '../../../utils/MainApi';
import { Loader } from '../../../components/Loader/Loader';
import { useNavigation } from '@react-navigation/native';
import { NoDataFound } from '../../../components/NoDataFound/NoDataFound';

export const NotificationPage = ({ }) => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(null);
  const [totalDataPresent, setTotalDataPresent] = useState(null);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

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
    fetchNotifications(1);
  }, []);

  const fetchNotifications = (page) => {
    setLoading(page === 1);
    mainApi.notioficationListing({
      page: page,
    })
      .then((result) => {
        if (result.status) {
          setTotalCount(result?.data?.total_count);
          setNotifications((prevNotifications) => {
            const newNotifications = page === 1 ? {} : { ...prevNotifications };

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
          setTotalDataPresent(Object.keys(result.data.item).length);
        }
        setLoading(false);
        setIsFetchingMore(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
        setIsFetchingMore(false);
      });
  };

  const handleLoadMore = () => {
    if (!isFetchingMore && totalDataPresent < totalCount) {
      setIsFetchingMore(true);
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchNotifications(nextPage);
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

  return (
    <ImageBackground
      source={MarriageBro}
      style={{ height: '100%', backgroundColor: color.bgColor }}>
      <Header title={'Notifications'} isBorderLine />
      {loading && currentPage === 1 ? (
        <Loader />
      ) : (
        <>
          {totalCount === 0 ? (
            <NoDataFound message={"No Notification Found"} />
          ) : (
            <SectionList
              sections={sections}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <NotificationCard data={item} />}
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
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.5}
              ListFooterComponent={isFetchingMore ? <Loader loadMore={true} /> : null}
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
