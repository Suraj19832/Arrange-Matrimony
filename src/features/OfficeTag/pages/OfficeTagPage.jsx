import { FlatList, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Header, RNButton, RNText } from '../../../components';
import { IMAGE_URL } from '../../../utils/urls';
import { color } from '../../../theme';
import { Icon } from '@rneui/themed';
import Logo from '../../../assets/icons/logo.png';
import moment from 'moment';
import * as Progress from 'react-native-progress';
import mainApi from '../../../utils/MainApi';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Loader } from '../../../components/Loader/Loader';
import { FirstLetterUppercase } from '../../../utils/utils';
import { useNavigation } from '@react-navigation/native';

export const OfficeTagPage = () => {
  const navigation = useNavigation();
  const [officeTag, setOfficeTag] = useState([]);
  const [shortList, setShortList] = useState(false);
  const [like, setLike] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    officeTagLists();
  }, [])

  const officeTagLists = () => {
    setLoading(true);
    mainApi.officeTagList({
      page: 1
    })
      .then((res) => {
        console.log(res, "<========");
        if (res?.status) {
          setOfficeTag(res?.data?.item);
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
      {loading == true ? (
        <Loader />
      ) : (

        <View>
          <Header />
          <View style={{
            marginHorizontal:10
          }}>
            <FlatList
            showsVerticalScrollIndicator={false}
              data={officeTag}
              renderItem={({ item }) => {
                return (
                  <View style={{
                  }}>
                    <View>
                      <TouchableOpacity
                        onPress={() => {
                          console.log("akjcnaskjncjasncxjs");
                          navigation.navigate('FullScreenImage', { uri: profileDetails?.picture1 });
                        }}
                      >
                        <Image
                          // resizeMode="stretch"
                          source={{
                            uri: item?.picture1,
                          }}
                          style={styles.imageStyle}
                        />
                      </TouchableOpacity>
                      <Image source={Logo} style={styles.logoStyle} />
                    </View>


                    <View>
                      <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginBottom: 10,
                        marginTop: 10,
                      }}>
                        <RNText
                          // style={{
                          //   width: "80%"
                          // }}
                          size={18} fontWeight={600}>
                          {item?.first_name} {item?.last_name}
                        </RNText>
                      </View>
                      <RNText style={{
                        marginBottom: 10
                      }} size={14} fontWeight={600}>
                        dfgvffrgvrfgvfrgvrfgvre
                      </RNText>
                      <View style={{
                        flexDirection: "row",
                        alignItems: "center"
                      }}>
                        <RNText size={13} fontWeight={600}>
                          Location :
                        </RNText>
                        <RNText size={13} fontWeight={600} style={{ marginLeft: 5, color: color.textDeepGrey }}>
                          fcdscfdscfdscfdscfdscfsdcf
                        </RNText>
                      </View>
                    </View>

                    <View style={styles.mainYellowDiv}>
                      <View>
                        <RNText size={14} fontWeight={600}>
                          Age
                        </RNText>
                        <RNText style={[styles.textStyle, {
                          textAlign: "left"
                        }]} size={12} fontWeight={700}>
                          dcfdecfdscfdscfdscfds
                        </RNText>
                      </View>

                      <View>
                        <RNText size={14} fontWeight={600}>
                          Height
                        </RNText>
                        <RNText style={[styles.textStyle, {
                          textAlign: "center"
                        }]} size={12} fontWeight={700}>
                          cfdecfdecfdscfdscfds
                        </RNText>
                      </View>

                      <View>
                        <RNText size={14} fontWeight={600}>
                          Monthly Income
                        </RNText>
                        <RNText style={[styles.textStyle, {
                          textAlign: "right"
                        }]} size={12} fontWeight={700}>
                          dscecdscfcfd
                        </RNText>
                      </View>
                    </View>
                  </View>
                )
              }}
            />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor
  },
  imageStyle: {
    aspectRatio: 1 / 1,
    width: '100%',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  innerContainer: {
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    // opacity: 0.9,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  logoStyle: {
    position: 'absolute',
    left: 10,
    top: 10,
    height: 60,
    width: 60,
    opacity: 0.5,
  },
  likeView: {
    position: 'absolute',
    right: 10,
    top: 10,
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: color.bgColor,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  mainYellowDiv: {
    backgroundColor: color?.yellow70,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 6
  },
  textStyle: {
    color: color?.textDeepGrey
  }
});
