import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {IMAGE_URL} from '../../../utils/urls';
import {RNText} from '../../../components';
import {color} from '../../../theme';
import {FirstLetterUppercase} from '../../../utils/utils';
import moment from 'moment';

export const StatementCard = ({data}) => {
  console.log(data?.no_exchange_date,">>>>>>>>>>>>>>????")
  const dateValidation = date => {
    if (date === '0000-00-00') {
      return '';
    }
    return date;
  };
  return (
    <View style={styles.container}>
      <View style={styles.rowContainer}>
        <Image
          resizeMode="stretch"
          height={120}
          source={{uri: data?.picture1}}
          resizeMethod="contain"
          style={{aspectRatio: 1 / 1, borderRadius: 20, marginRight: 16}}
        />
        <View>
          <RNText
            fontWeight={600}
            size={21}
            style={{paddingBottom: 4, width: '80%'}}>
            {FirstLetterUppercase(data?.first_name)}{' '}
            {FirstLetterUppercase(data?.middle_name)}{' '}
            {FirstLetterUppercase(data?.last_name)}
          </RNText>
          {/* removed phone number from profile statement */}
          <RNText size={12} fontWeight={600} style={{ paddingBottom: 4 }}>
            Customer Id : {data?.customer_id}
          </RNText>
          <RNText size={10} fontWeight={600} style={{ paddingBottom: 4 }}>
            No Exchange Date : {data?.no_exchange_date}
          </RNText>
          <RNText
            size={12}
            fontWeight={600}
            style={{color: color.textTertiaryColor}}>
            {moment(data?.no_exchange_date).format('DD.MM.YYYY')}
          </RNText>
          <RNText size={10} fontWeight={600} style={{paddingBottom: 4}}>
            First Sitting Date : {dateValidation(data?.first_sitting_date)}
          </RNText>
          <RNText size={10} fontWeight={600} style={{paddingBottom: 4}}>
            Second Sitting Date : {dateValidation(data?.second_sitting_date)}
          </RNText>
          <RNText size={10} fontWeight={600} style={{paddingBottom: 4}}>
            Third Sitting Date : {dateValidation(data?.third_sitting_date)}
          </RNText>
          <RNText size={10} fontWeight={600} style={{paddingBottom: 4}}>
            Fourth Sitting Date : {dateValidation(data?.fourth_sitting_date)}
          </RNText>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: color.lightPink,
    marginHorizontal: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 20,
    marginVertical: 8,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
