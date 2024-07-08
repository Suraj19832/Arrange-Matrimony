import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { View, Image, StyleSheet, BackHandler } from 'react-native';
import { Header } from '../Header/Header';
import { color } from '../../theme';

const FullScreenImage = ({ route }) => {
    const { uri } = route.params;
    const navigation = useNavigation();

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };

        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction
        );

        return () => backHandler.remove();
    }, [navigation]);

    return (
        <View style={styles.container}>
            <Header />
            <Image source={{ uri }} style={styles.fullImage} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: color.bgColor,
    },
    fullImage: {
        width: '100%',
        height: '90%',
        resizeMode: 'contain',
    },
});

export default FullScreenImage;
