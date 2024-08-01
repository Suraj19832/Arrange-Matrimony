import { FlatList, StyleSheet, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { color } from '../../../theme';
import { PlanCard, PlanHeader } from '../components';
import mainApi from '../../../utils/MainApi';
import { Loader } from '../../../components/Loader/Loader';
import { NoDataFound } from '../../../components/NoDataFound/NoDataFound';
import { useNavigation } from '@react-navigation/native';

export const PlanPage = () => {
  const [plan, setPlan] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPlanId, setCurrentPlanId] = useState(null);
  const navigation = useNavigation();

  useEffect(() => {
    const focusListener = navigation.addListener("focus", () => {
      setLoading(true);
      mainApi.membershipPlan()
        .then((res) => {
          if (res?.status) {
            mainApi.profile()
              .then((profileRes) => {
                if (profileRes?.status) {
                  const currentPlan = profileRes?.data?.current_plan;
                  setCurrentPlanId(currentPlan?.plan_id);
                }
                setLoading(false);
              })
              .catch((err) => {
                console.log(err);
                setLoading(false);
              });
            setPlan(res?.data);
          }
        })
        .catch((err) => {
          setLoading(false);
        });
    });
    return focusListener;
  }, [navigation]);

  const HandlePlan = (data) => {
    mainApi.getPlan({
      amount: "1",
      plan_id: data?.plan_id,
    })
      .then((res) => {
        console.log(res, "<=====================");
        if (res?.status) {
          navigation.navigate("Payment", { data: res?.data });
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <View style={styles.container}>
      <PlanHeader />
      {loading ? (
        <Loader />
      ) : (
        <>
          {plan?.length > 0 ? (
            <FlatList
              showsVerticalScrollIndicator
              data={plan}
              keyExtractor={(item) => item.plan_id.toString()}
              renderItem={({ item }) => (
                <PlanCard
                  data={item}
                  HandleGetPlan={HandlePlan}
                  isCurrentPlan={item.plan_id === currentPlanId}
                />
              )}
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
