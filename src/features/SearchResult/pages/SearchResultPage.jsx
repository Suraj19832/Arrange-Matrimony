import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { color } from '../../../theme';
import { Header, NormalButton, RNButton } from '../../../components';
import { SearchResultCard } from '../components';
import { FlatList } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';

export const SearchResultPage = () => {
  const navigation = useNavigation()
  const [likeLists, setlikeLists] = useState([
    {
      percent: 95,
      age: 25,
      occupation: "Software Developer",
      name: "Sougata Roy",
      image: "https://st2.depositphotos.com/13166358/42123/i/450/depositphotos_421230578-stock-photo-smiling-young-indian-lady-looking.jpg"
    },
    {
      percent: 85,
      age: 27,
      occupation: "Frontend Developer",
      name: "Sougata Roy",
      image: "https://images.pexels.com/photos/4307692/pexels-photo-4307692.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    },
    {
      percent: 95,
      age: 29,
      occupation: "Backend Developer",
      name: "Sougata Roy",
      image: "https://farm4.staticflickr.com/3224/3081748027_0ee3d59fea_z_d.jpg"
    },
    {
      percent: 95,
      age: 35,
      occupation: "Fullstack Developer",
      name: "Sougata Roy",
      image: "https://s3-alpha-sig.figma.com/img/99f6/ae53/c4480d7195a70b34741ab27e1b06e267?Expires=1719187200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=ihadxlKOfyjaSdlQhEaOkNeT0trlxZEOyXetk4VCF-P8OqzXLundcofMfSdIvd~6ebin9vFcN7EzwSeVCWGI5JwSJRlqDPbSPMc5tnOecFvwmwcs5WJnEz7oFFJggXjQ5GHRzdy1OO-Ok-jG-FUD0NDUiJ-9Q~1tdwyaHYkUhvhq~AeDjKi2xVSicz8HCcOs1WirkVIlDhYpeaOAUyBy5nk4DS9wGjOsGCY1c46pfleOpAsthoTuCpuoVshkDnRisBNt5HAVgiCq~k-OJcOvH58c7OHMy4nIWRaO015OeS-uKItvPdTwhbrZCP8Aw1ZbuhnfjoWA6WmN038Dfca3yg__"
    }
  ]);

  const handleShowDetails = (id) => {
    navigation.navigate('ProfileDetailsPage', { profileId: id });
  }

  return (
    <View style={styles.container}>
      <Header title={'Search Result'} isBorderLine />
      <FlatList
        data={likeLists}
        renderItem={({ item }) => {
          return (
            <View style={{
              marginBottom: 10
            }}>
              <SearchResultCard
                DataList={item}
              />
              <View
                style={{
                  flexDirection: 'row',
                  marginHorizontal: 10,
                  marginVertical: 10,
                }}>
                <View style={{ flex: 1 }}>
                  <NormalButton onPress={() => {
                    handleShowDetails(item?.profile_id)
                  }}>Full Details</NormalButton>
                </View>
                <View style={{ flex: 1 }}>
                  <RNButton>Send Response</RNButton>
                </View>
              </View>
            </View>
          )
        }}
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
