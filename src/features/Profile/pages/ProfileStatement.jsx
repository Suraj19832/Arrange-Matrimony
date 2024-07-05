import { FlatList, StyleSheet, Image, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import { Header, RNText } from '../../../components';
import { StatementCard } from '../components';
import TwoHeart from '../../../assets/images/two_heart.png';
import { useNavigation } from '@react-navigation/native';
import mainApi from '../../../utils/MainApi';
import { Loader } from '../../../components/Loader/Loader';
import { NoDataFound } from '../../../components/NoDataFound/NoDataFound';


export const ProfileStatement = () => {
  const navigation = useNavigation();
  const [statement, setStatement] = useState([]);
  const [batchCount, setBatchCount] = useState(null);
  const [totalCount, setTotalCount] = useState(null);
  const [totalDataPrensent, setTotalDataPrensent] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    ProfileStatementListing(nextPage);
  };

  useEffect(() => {
    ProfileStatementListing(1);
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

  const ProfileStatementListing = (page) => {
    setLoading(true);
    mainApi.profileStatement({
      page: page
    })
      .then((res) => {
        if (res?.status) {
          setTotalCount(res?.data?.total_count)
          setBatchCount(res?.data?.batch_count)
          if (page === 1) {
            setStatement(res?.data?.item);
            setTotalDataPrensent(res?.data?.item.length)
          } else {
            setStatement(prevStories => {
              if (page === 1) {
                return res?.data?.item;
              } else {
                const updatedData = [...prevStories, ...res?.data?.item];
                setTotalDataPrensent(updatedData.length);
                console.log(updatedData.length, "updatedData.length");
                return updatedData;
              }
            });
            // setStatement((prevStories) => [...prevStories, ...res?.data?.item]);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err, "<== errr");
        setLoading(false);
      })
  }
  return (
    <View style={styles.container}>
      <Header title={'Profile Statement'} isBorderLine />
      {loading == true ? (
        <Loader />
      ) : (
        <>
          {totalCount == 0 ? (
            <NoDataFound message={"No Data Found"} />
          ) : (
            <FlatList
              data={statement}
              keyExtractor={item => item}
              renderItem={({ item, index }) => <StatementCard data={item} />}
              ListFooterComponent={
                renderLoadMoreButton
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
