import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {LatestStoriesCard, StoryHeaderText} from '../components';
import {color, fontFamilyRob} from '../../../theme';
import {Header, RNText} from '../../../components';

export const LatestStoriesPage = () => {
  return (
    <View style={styles.container}>
      <Header />
      <FlatList
        data={['1', '2', '3', '4', '5']}
        keyExtractor={item => item}
        contentContainerStyle={{paddingBottom: 100}}
        showsVerticalScrollIndicator
        stickyHeaderIndices={[0]}
        ListHeaderComponent={
          <StoryHeaderText title1="Latest" title2="Stories" />
        }
        renderItem={item => <LatestStoriesCard />}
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
