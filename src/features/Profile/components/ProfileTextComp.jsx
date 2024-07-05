import { StyleSheet, View } from 'react-native';
import React from 'react';
import { RNText } from '../../../components';
import { color } from '../../../theme';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { FirstLetterUppercase } from '../../../utils/utils';
export const ProfileTextComponent = ({ data }) => {
  return (
    <View style={{
      flex: 1
    }}>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Profile Status
        </RNText>
        {data?.amount > 0 ? (
          <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
            <RNText
              fontWeight={500}
              size={14}
              style={{ color: color.textColorSecondary, textAlign: "right" }}>
              Paid {data?.amount} /-
            </RNText>
            {data?.amount > 0 && (
              <MaterialCommunityIcons
                name="check-decagram"
                size={20}
                color={color.green}
                style={{ paddingLeft: 10 }}
              />
            )}
          </View>
        ) : null}
      </View>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Name
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{ color: color.textColorSecondary, textAlign: "right" }}>
            {FirstLetterUppercase(data?.first_name)} {FirstLetterUppercase(data?.middle_name)} {FirstLetterUppercase(data?.last_name)}
          </RNText>
        </View>
      </View>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Guardian Name
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{ color: color.textColorSecondary, textAlign: "right" }}>
            {data?.guardian_full_name}
          </RNText>
        </View>
      </View>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Date Of Birth
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{ color: color.textColorSecondary, textAlign: "right" }}>
            {data?.dob_day ? `${data?.dob_day}.` : ""}{data?.dob_month ? `${data?.dob_month}.` : ""}{data?.dob_year}
          </RNText>
        </View>
      </View>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Marital Status
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{ color: color.textColorSecondary, textAlign: "right" }}>
            {data?.maritial_status}
          </RNText>
        </View>
      </View>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Mother Tounge
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{ color: color.textColorSecondary, textAlign: "right" }}>
            {data?.mother_tongue}
          </RNText>
        </View>
      </View>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Qualification
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{ color: color.textColorSecondary, textAlign: "right" }}>
            {data?.education}
          </RNText>
        </View>
      </View>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Service Type
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{ color: color.textColorSecondary, textAlign: "right" }}>
            {data?.servicetype}
          </RNText>
        </View>
      </View>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Location
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{ color: color.textColorSecondary, textAlign: "right" }}>
            {data?.city_name ? `${data?.city_name},` : ''}{data?.state_name}
          </RNText>
        </View>
      </View>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Religion
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{ color: color.textColorSecondary, textAlign: "right" }}>
            {data?.religion_name}
          </RNText>
        </View>
      </View>
      <View style={styles.container}>
        <RNText fontWeight={500} size={14}>
          Email
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{ color: color.textColorSecondary, textAlign: "right" }}>
            {data?.email}
          </RNText>
        </View>
      </View>
      <View style={[styles.container, {
        alignItems: "flex-start"
      }]}>
        <RNText fontWeight={500} size={14}>
          About Me
        </RNText>
        <View style={{ flexDirection: 'row', paddingHorizontal: 12, width: "80%" }}>
          <RNText
            fontWeight={500}
            size={14}
            style={{
              color: color.textColorSecondary, textAlign: "right",
              textAlign: "right"
            }}>
            {data?.about_me}
          </RNText>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: color.redColor,
    borderBottomWidth: 0.5,
    paddingVertical: 10,
    marginHorizontal: 10,
    marginVertical: 10,
  },
});
