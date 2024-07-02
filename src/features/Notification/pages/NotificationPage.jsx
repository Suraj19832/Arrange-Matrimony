import { FlatList, ImageBackground, StyleSheet, Image, TouchableOpacity, View, SectionList } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import MarriageBro from '../../../assets/images/marriage_bg.png';
import { Header, RNText } from '../../../components';
import { NotificationCard } from '../components';
import moment from 'moment';
import mainApi from '../../../utils/MainApi';
import TwoHeart from '../../../assets/images/two_heart.png';
import { Loader } from '../../../components/Loader/Loader';


export const NotificationPage = ({ }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [dateFor, setdateFor] = useState(moment(new Date()).format('YYYY-MM-DD'));
  const [currentPage, setCurrentPage] = useState(1);
  const [batchCount, setBatchCount] = useState(null);
  const [totalCount, setTotalCount] = useState(null);
  const [totalPage, setTotalPage] = useState(null);
  const [totalDataPrensent, setTotalDataPrensent] = useState(null);

  console.log({
    currentPage: currentPage,
    dateFor: dateFor,
    totalPage: totalPage,
    hasMore: hasMore,
    notifications: notifications?.length
  })

  useEffect(() => {
    notificationListing(1, moment(new Date()).format('YYYY-MM-DD'));
  }, [])

  const calculateTotalPage = (total = 0, batchCount = 0) => {
    if (total) {
      return (Math.floor(total / batchCount));
    }
    return 0
  }

  const groupNotificationsByDate = (notifications) => {
    const groupedNotifications = {};

    notifications.forEach(notification => {
      const notificationDate = moment(notification.date).format('YYYY-MM-DD');
      if (!groupedNotifications[notificationDate]) {
        groupedNotifications[notificationDate] = [];
      }
      groupedNotifications[notificationDate].push(notification);
    });

    return Object.keys(groupedNotifications).map(date => ({
      title: date,
      data: groupedNotifications[date]
    }));
  };


  const notificationListing = (page, date) => {
    setLoading(true);
    console.log({
      page: page,
      date: date
    }, "<====== ===== ===== ===== API CALL");
    mainApi.notioficationListing({
      page: page,
      date: date
    })
      .then((res) => {
        console.log(res, "<-----LISTING NOTI");
        // setCurrentPage(prev => prev + 1)
        if (!totalPage) {
          const calculateTotal = calculateTotalPage(Number(res?.data?.total_count), Number(res?.data?.batch_count))
          setTotalPage(calculateTotal)
        }

        if (res?.data?.batch_count == 0) {
          notificationNextDate(date);
        }
        setNotifications(prevStories => {
          const updatedData = [...prevStories, ...res?.data?.item];
          return updatedData;
          // return groupNotificationsByDate(updatedData);
        });
        // setNotifications(res?.data?.item)
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      })
  }

  const notificationNextDate = (date) => {
    mainApi.notioficationNextDate({
      date: date
    })
      .then((res) => {

        if (res.data.next_date == null) {
          setHasMore(false)
        } else {
          setdateFor(res.data.next_date);
          setCurrentPage(1)
          setTotalPage(null)
          notificationListing(1, res.data.next_date)
        }

      })
      .catch((err) => {
        console.log(err);
      })
  }

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    notificationListing(nextPage, dateFor);
    // notificationListing();
  };


  const renderLoadMoreButton = () => {
    console.log(totalDataPrensent, "<=========totalDataPrensent");
    console.log(totalCount, "<=========totalCount");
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
        <FlatList
          data={["1"]}
          keyExtractor={(item, index) => item.type === 'header' ? `header-${index}` : item.id ? item?.id?.toString() : index?.toString()}
          renderItem={({ item }) => (
            <View>
              <FlatList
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
              />

              {/* <SectionList
        sections={notifications}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <NotificationCard data={item} />
        )}
        renderSectionHeader={({ section: { title } }) => (
          <RNText fontWeight={600} size={13} style={{ paddingLeft: 10 }}>
            {title}
          </RNText>
        )}
        ListFooterComponent={renderLoadMoreButton}
      /> */}
            </View>
          )}
        />
      )}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: color.bgColor },
});
