// import { FlatList, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import { Header, RNButton, RNText } from '../../../components';
// import { IMAGE_URL } from '../../../utils/urls';
// import { color } from '../../../theme';
// import { Icon } from '@rneui/themed';
// import Logo from '../../../assets/icons/logo.png';
// import moment from 'moment';
// import * as Progress from 'react-native-progress';
// import mainApi from '../../../utils/MainApi';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { Loader } from '../../../components/Loader/Loader';
// import { FirstLetterUppercase } from '../../../utils/utils';
// import { useNavigation } from '@react-navigation/native';

// export const OfficeTagPage = () => {
//   const navigation = useNavigation();
//   const [officeTag, setOfficeTag] = useState([]);
//   const [shortList, setShortList] = useState(false);
//   const [like, setLike] = useState(false);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     officeTagLists();
//   }, [])

//   const officeTagLists = () => {
//     setLoading(true);
//     mainApi.officeTagList({
//       page: 1
//     })
//       .then((res) => {
//         console.log(res, "<========");
//         if (res?.status) {
//           setOfficeTag(res?.data?.item);
//         }
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.log(err, "<== errr");
//         setLoading(false);
//       })
//   }


//   return (
//     <View style={styles.container}>
//       {loading == true ? (
//         <Loader />
//       ) : (

//         <View>
//           <Header />
//           <View style={{
//             marginHorizontal:10
//           }}>
//             <FlatList
//             showsVerticalScrollIndicator={false}
//               data={officeTag}
//               renderItem={({ item }) => {
//                 return (
//                   <View style={{
//                   }}>
//                     <View>
//                       <TouchableOpacity
//                         onPress={() => {
//                           console.log("akjcnaskjncjasncxjs");
//                           navigation.navigate('FullScreenImage', { uri: profileDetails?.picture1 });
//                         }}
//                       >
//                         <Image
//                           // resizeMode="stretch"
//                           source={{
//                             uri: item?.picture1,
//                           }}
//                           style={styles.imageStyle}
//                         />
//                       </TouchableOpacity>
//                       <Image source={Logo} style={styles.logoStyle} />
//                     </View>


//                     <View>
//                       <View style={{
//                         flexDirection: 'row',
//                         alignItems: 'center',
//                         marginBottom: 10,
//                         marginTop: 10,
//                       }}>
//                         <RNText
//                           // style={{
//                           //   width: "80%"
//                           // }}
//                           size={18} fontWeight={600}>
//                           {item?.first_name} {item?.last_name}
//                         </RNText>
//                       </View>
//                       <RNText style={{
//                         marginBottom: 10
//                       }} size={14} fontWeight={600}>
//                         dfgvffrgvrfgvfrgvrfgvre
//                       </RNText>
//                       <View style={{
//                         flexDirection: "row",
//                         alignItems: "center"
//                       }}>
//                         <RNText size={13} fontWeight={600}>
//                           Location :
//                         </RNText>
//                         <RNText size={13} fontWeight={600} style={{ marginLeft: 5, color: color.textDeepGrey }}>
//                           fcdscfdscfdscfdscfdscfsdcf
//                         </RNText>
//                       </View>
//                     </View>

//                     <View style={styles.mainYellowDiv}>
//                       <View>
//                         <RNText size={14} fontWeight={600}>
//                           Age
//                         </RNText>
//                         <RNText style={[styles.textStyle, {
//                           textAlign: "left"
//                         }]} size={12} fontWeight={700}>
//                           dcfdecfdscfdscfdscfds
//                         </RNText>
//                       </View>

//                       <View>
//                         <RNText size={14} fontWeight={600}>
//                           Height
//                         </RNText>
//                         <RNText style={[styles.textStyle, {
//                           textAlign: "center"
//                         }]} size={12} fontWeight={700}>
//                           cfdecfdecfdscfdscfds
//                         </RNText>
//                       </View>

//                       <View>
//                         <RNText size={14} fontWeight={600}>
//                           Monthly Income
//                         </RNText>
//                         <RNText style={[styles.textStyle, {
//                           textAlign: "right"
//                         }]} size={12} fontWeight={700}>
//                           dscecdscfcfd
//                         </RNText>
//                       </View>
//                     </View>
//                   </View>
//                 )
//               }}
//             />
//           </View>
//         </View>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: color.bgColor
//   },
//   imageStyle: {
//     aspectRatio: 1 / 1,
//     width: '100%',
//     borderTopRightRadius: 10,
//     borderTopLeftRadius: 10,
//   },
//   innerContainer: {
//     borderTopRightRadius: 10,
//     borderTopLeftRadius: 10,
//     // opacity: 0.9,
//     position: 'absolute',
//     bottom: 0,
//     width: '100%',
//     paddingVertical: 10,
//     paddingHorizontal: 10,
//   },
//   logoStyle: {
//     position: 'absolute',
//     left: 10,
//     top: 10,
//     height: 60,
//     width: 60,
//     opacity: 0.5,
//   },
//   likeView: {
//     position: 'absolute',
//     right: 10,
//     top: 10,
//     height: 40,
//     width: 40,
//     borderRadius: 20,
//     backgroundColor: color.bgColor,
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center"
//   },
//   mainYellowDiv: {
//     backgroundColor: color?.yellow70,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 20,
//     marginBottom: 20,
//     padding: 15,
//     borderRadius: 6
//   },
//   textStyle: {
//     color: color?.textDeepGrey
//   }
// });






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
import moment from 'moment';


export const OfficeTagPage = ({ route }) => {
  const navigation = useNavigation();
  const data = route.params;
  const [someoneLikeYou, setSomeoneLikeYou] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [shortList, setShortList] = useState(false);
  const [batchCount, setBatchCount] = useState(null);
  const [totalCount, setTotalCount] = useState(null);
  const [totalDataPrensent, setTotalDataPrensent] = useState(null);
  const [loading, setLoading] = useState(false);

  const dateValidation = date => {
    if (date === '0000-00-00') {
      return '';
    }
    return date;
  };


  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    SomeoneLikeYou(nextPage);
  };

  useEffect(() => {
    SomeoneLikeYou(1);
  }, [])

  const handleToggleLike = (customerId, isLiked) => {
    mainApi.profileLike({
      receiver_customer_id: customerId
    })
      .then((res) => {
        if (res?.status) {
          SomeoneLikeYou(currentPage);
        }
      })
      .catch((err) => {
        console.log(err, "<-----err");
      });
  };

  const renderLoadMoreButton = () => {
    console.log(totalDataPrensent, "<=========totalDataPrensent");
    console.log(totalCount, "<=========totalCount");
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
                borderColor: color.dotColor,marginBottom:20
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

  const SomeoneLikeYou = (page) => {
    setLoading(true);
    mainApi.officeTagList({
      page: page
    })
      .then((res) => {
        if (res?.status) {
          setTotalCount(res?.data?.total_count)
          setBatchCount(res?.data?.batch_count)
          if (page === 1) {
            setSomeoneLikeYou(res?.data?.item);
            setTotalDataPrensent(res?.data?.item.length)
          } else {
            setSomeoneLikeYou(prevStories => {
              if (page === 1) {
                return res?.data?.item;
              } else {
                const updatedData = [...prevStories, ...res?.data?.item];
                setTotalDataPrensent(updatedData.length);
                console.log(updatedData.length, "updatedData.length");
                return updatedData;
              }
            });
            // setSomeoneLikeYou((prevStories) => [...prevStories, ...res?.data?.item]);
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
          SomeoneLikeYou(currentPage);
        }
      })
      .catch((err) => {
        console.log(err);
      })
  }

  return (
    <View style={styles.container}>
      <Header title={'Office Tag'} isBorderLine />
      {loading == true ? (
        <Loader />
      ) : (
        <>
          {someoneLikeYou.length > 0 ? (
            <FlatList
              data={someoneLikeYou}
              renderItem={({ item }) => {
                const currentDate = moment().format('YYYY-MM-DD');
                return (
                  <View style={{
                    marginBottom: 10
                  }}>
                    <ProfileCard
                      DataList={item}
                      onToggleLike={handleToggleLike}
                      isDate={data?.screenName == 'SomeoneLikeYouPage' ? false : true}
                      officeTag={true}
                    />
                    <View style={{
                      width: "92%",
                      marginLeft: "4%",
                      // backgroundColor:color.yellow70
                    }}>
                      {/* <RNText size={13} fontWeight={600}>
                        Customer Id: {item?.customer_id}
                      </RNText> */}
                      <RNText size={13} fontWeight={600}>
                        {item?.servicetype} {item?.business_type}
                      </RNText>
                      <RNText size={13} fontWeight={600}>
                        Age : {item?.age ? `${item?.age} Years` : ""}
                      </RNText>
                      <RNText size={13} fontWeight={600}>
                        No Exchange Date : {item?.no_exchange_date ? `${dateValidation(item?.no_exchange_date)}` : ""}
                      </RNText>
                      <RNText size={13} fontWeight={600}>
                        1st Sitting Date : {item?.first_sitting_date ? `${dateValidation(item?.first_sitting_date)}` : ""}
                      </RNText>
                      <RNText size={13} fontWeight={600}>
                        2nd Sitting Date : {item?.second_sitting_date ? `${dateValidation(item?.second_sitting_date)}` : ""}
                      </RNText>
                      <RNText size={13} fontWeight={600}>
                        3rd Sitting Date : {item?.third_sitting_date ? `${dateValidation(item?.third_sitting_date)}` : ""}
                      </RNText>
                      <RNText size={13} fontWeight={600}>
                        Meet Time : {item?.meet_time ? `${item?.meet_time}` : ""}
                      </RNText>
                      <RNText size={13} fontWeight={600}>
                        Meet Date : {item?.meet_date ? `${item?.meet_date}` : ""}
                      </RNText>
                      <RNText size={13} fontWeight={600}>
                        Meet Place : {item?.meet_place ? `${item?.meet_place}` : ""}
                      </RNText>
                      {currentDate == item?.meet_date ? (
                        <>
                          <RNText size={13} fontWeight={600}>
                            Address : {item?.present_address ? `${item?.present_address}` : ""}
                          </RNText>
                          <RNText size={13} fontWeight={600}>
                            Contact No : {item?.mobile_no ? `${item?.mobile_no}` : ""}
                          </RNText>
                        </>
                      ) : (
                        <RNText size={13} fontWeight={600}>
                          Address & Contact No : Content available before 1 day of Meeting Date.
                        </RNText>
                      )}
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        marginHorizontal: 15,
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
                            // setShortList(!shortList)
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
