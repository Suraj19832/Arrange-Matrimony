import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { color } from '../../../theme';
import { Header, NormalButton, RNButton } from '../../../components';
import { LikeSomeoneCard } from '../components';
import { FlatList } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';

export const YouLikeSomeonePage = () => {
  const navigation = useNavigation();


  const handleShowDetails = () => {
    navigation.navigate('ProfileDetailsPage');
  }
  return (
    <View style={styles.container}>
    <Header title={'You Like Someone'} isBorderLine />
      <FlatList
      data={[1,2,3,4,5]}
        renderItem={() => {
          return (
            <View style={{
              marginBottom:10
            }}>
              <LikeSomeoneCard />
              <View
                style={{
                  flexDirection: 'row',
                  marginHorizontal: 10,
                  marginVertical: 10,
                }}>
                <View style={{ flex: 1 }}>
                  <NormalButton onPress={handleShowDetails}>Full Details</NormalButton>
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
