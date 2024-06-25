import React from 'react';
import { Icon } from '@rneui/themed';
import { StyleSheet, View, Image, ActivityIndicator, Dimensions } from 'react-native';
import { color, fontFamilyRob } from '../../theme';
import { useNavigation } from '@react-navigation/native';
import { Text } from 'react-native';


export const Loader = ({ }) => {
    const navigation = useNavigation();
    return (
        <View style={style.container}>
            <ActivityIndicator size={50} color={color.dotColor} />
            <Text style={style.text}>Please Wait</Text>
        </View>
    );
};
const style = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor: color.bgColor,
        marginTop:Dimensions.get("window").height * 0.4
    },
    text:{
        fontSize:20,
        fontWeight:"600",
        color:color.dotColor,
        textAlign:"center"
    }
});
