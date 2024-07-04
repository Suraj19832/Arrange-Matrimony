import { FlatList, StyleSheet, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import { PlanCard, PlanHeader } from '../components';
import mainApi from '../../../utils/MainApi';
import { Loader } from '../../../components/Loader/Loader';
import { NoDataFound } from '../../../components/NoDataFound/NoDataFound';

export const PlanPage = () => {
  const [plan, setPlan] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    mainApi.membershipPlan()
      .then((res) => {
        if (res?.status) {
          setPlan(res?.data);
          setLoading(false);
        }
      })
      .catch((err) => {
        setLoading(false);
      })
  }, [])

  return (
    <View style={styles.container}>
      <PlanHeader />
      {loading == true ? (
        <Loader />
      ) : (
        <>
          {plan?.length > 0 ? (
            <FlatList
              showsVerticalScrollIndicator
              data={plan}
              keyExtractor={item => item}
              renderItem={({ item, index }) => <PlanCard data={item} />}
            />
          ) : (
            <NoDataFound message={"No Plan Found"} />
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
