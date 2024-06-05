import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {color} from '../../../theme';
import {Header} from '../../../components';
import {StatementCard} from '../components';

export const ProfileStatement = () => {
  return (
    <View style={styles.container}>
      <Header title={'Profile Statement'} isBorderLine />
      <FlatList
        data={[1, 2, 3, 4, 5, 6]}
        keyExtractor={item => item}
        renderItem={({item, index}) => <StatementCard />}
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
