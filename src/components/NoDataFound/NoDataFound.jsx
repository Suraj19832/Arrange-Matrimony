import React from 'react';
import { Icon } from '@rneui/themed';
import { StyleSheet, View, Image, ActivityIndicator, Dimensions } from 'react-native';
import { color, fontFamilyDamion, fontFamilyPoppins, fontFamilyRob } from '../../theme';
import { useNavigation } from '@react-navigation/native';
import { Text } from 'react-native';
import image from "../../assets/images/NoDataFound.png";


export const NoDataFound = ({ message }) => {
    const navigation = useNavigation();
    return (
        <View style={style.container}>
            {/* <ActivityIndicator size={50} color={color.dotColor} /> */}
            <Image
                style={{
                    width:Dimensions.get("window").width * 0.8,
                    height: Dimensions.get("window").height * 0.5,
                    alignSelf:"center",
                    objectFit:"contain"
                }}
                source={require("../../assets/images/NoDataFound.png")}
            />
            <Text style={style.text}>{message}</Text>
        </View>
    );
};
const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: color.bgColor,
        marginTop: Dimensions.get("window").height * 0.1,

    },
    text: {
        fontSize: 25,
        color: color.grey,
        textAlign: "center",
        flexWrap:"wrap",
        paddingHorizontal:20,
        fontFamily: fontFamilyPoppins[400],
    }
});
