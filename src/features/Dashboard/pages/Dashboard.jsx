import { View, Text, FlatList, Dimensions } from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import { RNText } from '../../../components';
import {
  ImageSliderDash,
  MyProfileCard,
  ProfileCard,
  ProfileSuggestion,
  PromotionVideo,
  RecentProfile,
  RecentVisitors,
} from '../components';
import { color, fontFamilyRob } from '../../../theme';
import YoutubePlayer from 'react-native-youtube-iframe';
import { Icon } from '@rneui/themed';
import { useDrawerStatus } from '@react-navigation/drawer';
import mainApi from '../../../utils/MainApi';
import { Loader } from '../../../components/Loader/Loader';
import { AppContext } from '../../../config/AppContext';
import { NoDataFound } from '../../../components/NoDataFound/NoDataFound';
import { useNavigation } from '@react-navigation/native';
import { FirstLetterUppercase } from '../../../utils/utils';


export const Dashboard = () => {
  const [profileData, setProfileData] = useState([]);
  const [profileSuggestionData, setProfileSuggestionData] = useState([]);
  const [profileRecentData, setProfileRecentData] = useState([]);
  const [dashboardBannerData, setDashboardBannerData] = useState([]);
  const [dashboardVideosData, setDashboardVideosData] = useState([]);
  const [showProfile, setShowProfile] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setUserData } = useContext(AppContext);
  const navigation = useNavigation();

  useEffect(() => {
    setLoading(true);
    mainApi.profile()
      .then((res) => {
        if (res?.status) {
          setProfileData(res?.data);
          setUserData(res?.data);
          setShowProfile(true);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      })
  }, [])

  useEffect(() => {
    setLoading(true);
    mainApi.dashboardBanners()
      .then((res) => {
        if (res?.status) {
          setDashboardBannerData(res?.data?.map(item => ({ img: item.banner })));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      })
  }, [])

  // useEffect(() => {
  //   setLoading(true);
  //   mainApi.profileSuggestion()
  //     .then((res) => {
  //       if (res?.status) {
  //         setProfileSuggestionData(res?.data?.item);
  //         console.log(res?.data?.item.length, "<================LENGTH");
  //       }
  //       setLoading(false);
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //       setLoading(false);
  //     })
  // }, [])

  useEffect(() => {
    const focusListener = navigation.addListener("focus", () => {
      suggestionProfile()
    });
    return focusListener;
  }, [navigation]);

  useEffect(() => {
    const focusListener = navigation.addListener("focus", () => {
      recentProfile()
    });
    return focusListener;
  }, [navigation]);

  const recentProfile = () => {
    setLoading(true);
    mainApi.recentProfileSuggestion()
      .then((res) => {
        if (res?.status) {
          setProfileRecentData(res?.data);
          console.log(res?.data, "<================recentProfileSuggestion");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      })
  }

  const suggestionProfile = () => {
    setLoading(true);
    mainApi.profileSuggestion()
      .then((res) => {
        if (res?.status) {
          setProfileSuggestionData(res?.data?.item);
          console.log(res?.data, "<================profileSuggestion");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      })
}

useEffect(() => {
  setLoading(false);
  mainApi.dashboardVideos()
    .then((res) => {
      if (res?.status) {
        setDashboardVideosData(res?.data);
      }
      setLoading(false);
    })
    .catch((err) => {
      console.log(err);
      setLoading(false);
    })
}, [])

const handleToggleLikeProfile = (customerId, isLiked) => {
  mainApi.profileLike({
    receiver_customer_id: customerId
  })
    .then((res) => {
      if (res?.status) {
        console.log(res,"<=====LIKEEEEEEEEEEEEEE");
        
        // recentProfile();
        // suggestionProfile();
      }
    })
    .catch((err) => {
      console.log(err, "<-----err");
    });
};

return (
  <>
    {loading == true ? (
      <View style={{
        backgroundColor: color.bgColor,
        height: Dimensions.get("window").height * 1
      }}>
        <Loader />
      </View>
    ) : (
      <FlatList
        data={[{ key: 'Dashboard' }]}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item.key}
        contentContainerStyle={{
          backgroundColor: color.bgColor,
          paddingBottom: 120,
        }}
        ListHeaderComponent={
          <>
            {showProfile && (
              <MyProfileCard profileUrl={profileData?.pictures[0]} userId={profileData?.profile_id} name={`${FirstLetterUppercase(profileData?.first_name)} ${FirstLetterUppercase(profileData?.last_name)}`} />
            )}
            <View style={{
              marginTop: 20
            }}>
              <ImageSliderDash
                caroselImageStyle={{
                  resizeMode: 'cover',
                  height: 180,
                  marginTop: 5
                }}
                images={dashboardBannerData}
              />
            </View>
          </>
        }
        renderItem={item => (
          <View>
            {profileRecentData?.length > 0 ? (
              <RecentProfile data={profileRecentData} handleToggleLike={handleToggleLikeProfile} />
            ) : (
              null
            )}

            {profileSuggestionData?.length > 0 ? (
              <ProfileSuggestion suggestionData={profileSuggestionData} handleToggleLikeSuggestion={handleToggleLikeProfile} />
            ) : (
              null
            )}
            <PromotionVideo data={dashboardVideosData} />
            {/* <RecentVisitors /> */}
          </View>
        )}
      />
    )}
  </>
);
};
