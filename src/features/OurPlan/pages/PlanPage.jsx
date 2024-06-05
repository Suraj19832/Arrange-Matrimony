import {FlatList, StyleSheet, View} from 'react-native';
import React from 'react';
import {color} from '../../../theme';
import {PlanCard, PlanHeader} from '../components';

export const PlanPage = () => {
  return (
    <View style={styles.container}>
      <PlanHeader />
      <FlatList
        showsVerticalScrollIndicator
        data={[1, 2, 3, 4, 5]}
        keyExtractor={item => item}
        renderItem={({item, index}) => <PlanCard />}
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
