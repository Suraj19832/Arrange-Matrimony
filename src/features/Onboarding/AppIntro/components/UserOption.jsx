import { Dimensions, StyleSheet, TouchableOpacity, View } from 'react-native';
import { RNButton, RNText } from '../../../../components';
import { color, fontFamilyAbel } from '../../../../theme';
import newUser from '../../../../assets/images/new_user.png';
import existUser from '../../../../assets/images/exist_user.png';
import { Image } from '@rneui/themed';
import useMartialStatus from '../hooks/useMartialStatus';
import { useNavigation } from '@react-navigation/native';


export const UserOption = () => {
  const { handleSelectGender, selectGender, handleNextSelectGender } =
    useMartialStatus();
  const navigation = useNavigation();

  const styles = style(selectGender);
  return (
    <View style={{
      alignItems: 'center',
      marginTop: Dimensions.get("window").height * 0.2
    }}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => {
          navigation.navigate("AppIntroSlider");
        }}
        style={{ alignItems: 'center', marginBottom: 10 }}>
        <View
          style={[
            styles.circle,
            {
              backgroundColor: color.bgColor,
            },
          ]}>
          <Image
            source={newUser}
            style={{
              height: 100,
              width: "80%",
              objectFit: "contain",
              alignSelf: "center",
              marginLeft: "10%",
            }}
          />
        </View>
        <RNText
          style={{
            fontSize: 18,
            color: color.textTertiaryColor,
          }}>
          New User ?
        </RNText>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => {
          navigation.navigate("LoginWithPassword");
        }}
        style={{ alignItems: 'center', marginBottom: 12 }}>
        <View
          style={[
            styles.circle,
            {
              backgroundColor: color.bgColor,
            },
          ]}>
          <Image
            source={existUser}
            style={{
              height: 100,
              width: "80%",
              objectFit: "contain",
              alignSelf: "center",
              marginLeft: "10%",
              tintColor: color.dotColor,
            }}
          />
        </View>
        <RNText
          style={{
            fontSize: 18,
            color:color.textTertiaryColor,
          }}>
          Existing User ?
        </RNText>
      </TouchableOpacity>
    </View>
  );
};
const style = selectGender =>
  StyleSheet.create({
    circle: {
      borderWidth: 1,
      borderRadius: 20,
      elevation: 4,
      width: 200,
      height: 200,
      borderColor: color.dotColor,
      shadowColor: color.dotColor,
      backgroundColor: color.bgColor,
      marginBottom: 20,
      justifyContent: 'center',
    },
  });
