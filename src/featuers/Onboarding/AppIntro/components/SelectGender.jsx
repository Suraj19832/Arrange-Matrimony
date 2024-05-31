import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {RNButton, RNText} from '../../../../components';
import {color, fontFamilyAbel} from '../../../../theme';
import GenderFemale from '../../../../assets/images/gender_female.png';
import GenderMale from '../../../../assets/images/gender_male.png';
import {Image} from '@rneui/themed';
import useMartialStatus from '../hooks/useMartialStatus';
export const SelectGender = () => {
  const {handleSelectGender, selectGender, handleNextSelectGender} =
    useMartialStatus();
  const styles = style(selectGender);
  return (
    <View style={{alignItems: 'center'}}>
      <RNText
        style={{
          fontFamily: fontFamilyAbel[400],
          color: color.redColor,
          fontSize: 30,
          marginBottom: 20,
        }}>
        Select Gender
      </RNText>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => handleSelectGender('Male')}
        style={{alignItems: 'center', marginBottom: 10}}>
        <View
          style={[
            styles.circle,
            {
              backgroundColor:
                selectGender == 'Male' ? color.dotColor : color.bgColor,
            },
          ]}>
          <Image
            source={GenderMale}
            style={{
              height: 60,
              marginLeft: 14,
              tintColor: selectGender == 'Male' ? color.bgColor : null,
            }}
          />
        </View>
        <RNText
          style={{
            fontSize: 18,
            color:
              selectGender == 'Male' ? color.dotColor : color.textTertiaryColor,
          }}>
          Male
        </RNText>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => handleSelectGender('Female')}
        style={{alignItems: 'center', marginBottom: 12}}>
        <View
          style={[
            styles.circle,
            {
              backgroundColor:
                selectGender == 'Female' ? color.dotColor : color.bgColor,
            },
          ]}>
          <Image
            source={GenderFemale}
            style={{
              height: 64,
              marginLeft: 22,
              tintColor:
                selectGender == 'Female' ? color.bgColor : color.dotColor,
            }}
          />
        </View>
        <RNText
          style={{
            fontSize: 18,
            color:
              selectGender == 'Female'
                ? color.dotColor
                : color.textTertiaryColor,
          }}>
          Female
        </RNText>
      </TouchableOpacity>
      <RNButton disabled={selectGender === ''} onPress={handleNextSelectGender}>
        Next
      </RNButton>
    </View>
  );
};
const style = selectGender =>
  StyleSheet.create({
    circle: {
      borderWidth: 1,
      borderRadius: 100,
      elevation: 4,
      width: 100,
      height: 100,
      borderColor: color.dotColor,
      shadowColor: color.dotColor,
      backgroundColor: color.bgColor,
      marginBottom: 20,
      justifyContent: 'center',
    },
  });
