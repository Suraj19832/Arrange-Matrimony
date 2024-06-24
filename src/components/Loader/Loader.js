import React from 'react';
import { Icon } from '@rneui/themed';
import { StyleSheet, View, Image } from 'react-native';
import { color, fontFamilyRob } from '../../theme';
import { useNavigation } from '@react-navigation/native';
import { RNText } from '../Text/RNText';
import hrtCart from '../../assets/images/cart_heart.png';


export const Header = ({ onPress, title, isBorderLine = false, rightIcon }) => {
    const navigation = useNavigation();
    return (
        <View>

        </View>
    );
};
const style = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: color.bgColor,
        marginVertical: 10,
    },
});
