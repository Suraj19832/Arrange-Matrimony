import { FlatList, ImageBackground, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import MarriageBro from '../../../assets/images/marriage_bg.png';
import { Header, RNText } from '../../../components';
import { NotificationCard } from '../components';
import moment from 'moment';
import mainApi from '../../../utils/MainApi';

const getHeaderTitle = date => {
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString(); // 86400000 milliseconds = 1 day
  if (date === today) {
    return 'Today';
  } else if (date === yesterday) {
    return 'Yesterday';
  } else {
    return date;
  }
};
const notifications = [
  { id: 1, title: 'Notification 1', date: new Date() },
  { id: 2, title: 'Notification 2', date: new Date() },
  { id: 3, title: 'Notification 2', date: new Date() },
  {
    id: 4,
    title: 'Notification 3',
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: 5,
    title: 'Notification 4',
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: 6,
    title: 'Notification 4',
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: 7,
    title: 'Notification 4',
    date: new Date(new Date().setDate(new Date().getDate() - 2)),
  },
  {
    id: 8,
    title: 'Notification 4',
    date: new Date(new Date().setDate(new Date().getDate() - 3)),
  },
  // Add more notifications with different dates here
];
export const NotificationPage = ({ }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [dateFor, setdateFor] = useState(moment(new Date()).format('DD-MM-YYYY'));

  useEffect(() => {
    fetchNextDate();
  }, []);

  const fetchNextDate = async () => {
    try {
      console.log({
        page: 1,
        date: moment(new Date()).format('DD-MM-YYYY')
      });
      mainApi.notioficationNextDate({
        page: 1,
        date: dateFor
      })
        .then((res) => {
          if (res?.status) {
            if (res?.data?.next_date) {
              setdateFor(res?.data?.next_date)
              fetchNotifications(res?.data?.next_date);
            } else {
              setHasMore(false);
              setLoading(false);
            }
          }
        })
        .catch((err) => {
          console.log(err);
        })
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const fetchNotifications = async (currentDate) => {
    try {
      setLoading(true);
      console.log({
        page: 1,
        date: currentDate
      });
      mainApi.notioficationListing({
        page: 1,
        date: currentDate
      })
        .then((res) => {
          if (res?.status) {
            if (res?.data.item.length > 0) {
              setNotifications((prevNotifications) => [
                ...prevNotifications,
                { date: currentDate, data: res?.data?.item },
              ]);
              setHasMore(data.batch_count > 0);
            } else {
              fetchNextDate();
            }
          }
        })
        .catch((err) => {
          console.log(err);
        })
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (hasMore) {
      fetchNextDate();
    }
  };

  const formatDate = (dateString) => {
    const date = moment(dateString);
    if (date.isSame(moment(), 'day')) {
      return 'Today';
    } else {
      return date.format('D MMM, YYYY');
    }
  };
  // useEffect(() => {
  //   console.log({
  //     page: 1,
  //     date: moment(new Date()).format('DD-MM-YYYY')
  //   });
  //   mainApi.notioficationListing({
  //     page: 1,
  //     date: "2024-06-26"
  //   })
  //     .then((res) => {
  //       console.log(res);
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     })
  // }, [])


  return (
    <ImageBackground
      source={MarriageBro}
      style={{ height: '100%', backgroundColor: color.bgColor }}>
      <Header title={'Notifications'} isBorderLine />
      <FlatList
        data={["1"]}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View>
            <RNText fontWeight={600} size={13} style={{ paddingLeft: 10 }}>
              {/* {item.title} */}
              {moment(new Date()).format('MMMM D, YYYY')}
            </RNText>
            <FlatList
              data={notifications}
              keyExtractor={(notification, index) => notification.id.toString()}
              renderItem={({ notification }) => (
                // <NotificationItem title={notification.title} />
                <NotificationCard data={notification} />
              )}
            />
          </View>
        )}
      />
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: color.bgColor },
});
