import { StyleSheet, Image, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import { Header, NormalButton, RNButton, RNText } from '../../../components';
import { FlatList } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import { ProfileCard } from '../../../components/ProfileCard/ProfileCard';
import mainApi from '../../../utils/MainApi';
import TwoHeart from '../../../assets/images/two_heart.png';

export const SuggestionPage = () => {
  const navigation = useNavigation()
  const [profileSuggestion, setProfileSuggestion] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [shortList, setShortList] = useState(false);

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    ProfileSuggestion(nextPage);
    console.log(nextPage,"<---------")
  };

  useEffect(() => {
    ProfileSuggestion(1);
  }, [])

  const renderLoadMoreButton = () => {
    return (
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
    );
  };

  const ProfileSuggestion = (page) => {
    mainApi.profileSuggestion({
      page: page
    })
      .then((res) => {
        if (res?.status) {
          if (page == 1) {
            setProfileSuggestion(res?.data?.item);
          } else {
            setProfileSuggestion((prevStories) => [...prevStories, ...res?.data?.item]);
          }
        }
      })
      .catch((err) => {
        console.log(err, "<== errr");
      })
  }

  const handleShowDetails = (id) => {
    navigation.navigate('ProfileDetailsPage', { profileId: id });
  }

  return (
    <View style={styles.container}>
    <Header title={'Suggestion'} isBorderLine rightIcon />
    <FlatList
      style={{
        paddingHorizontal: 5
      }}
      data={profileSuggestion}
      renderItem={({ item }) => {
        return (
          <View style={{
            marginBottom: 10
          }}>
            <ProfileCard
              DataList={item}
            />
            <View
              style={{
                flexDirection: 'row',
                marginHorizontal: 10,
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
                    setShortList(!shortList)
                  }}
                >{shortList ? "Remove from Shortlist" : "Add to Shortlist"}</RNButton>
              </View>
            </View>
          </View>
        )
      }}
      ListFooterComponent={renderLoadMoreButton}

    />
  </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
  },
});
