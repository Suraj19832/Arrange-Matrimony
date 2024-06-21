import { FlatList, StyleSheet, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import { PlanCard, PlanHeader } from '../components';
import mainApi from '../../../utils/MainApi';

export const PlanPage = () => {
  const [plan, setPlan] = useState([]);

  useEffect(() => {
    mainApi.membershipPlan()
      .then((res) => {
        if (res?.status) {
          setPlan(res?.data)
        }
      })
      .catch((err) => {

      })
  }, [])

  return (
    <View style={styles.container}>
      <PlanHeader />
      <FlatList
        showsVerticalScrollIndicator
        data={plan}
        keyExtractor={item => item}
        renderItem={({ item, index }) => <PlanCard data={item} />}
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
