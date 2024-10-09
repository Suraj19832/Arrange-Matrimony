import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import mainApi from '../../../utils/MainApi';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';

const Payment = ({ route }) => {
    const data = route?.params?.data;
    const navigation = useNavigation();
    useEffect(() => {
        const interval = setInterval(() => {
            mainApi.getPlanStatus({
                merchant_transaction_id: data?.merchant_transaction_id
            })
                .then((res) => {
                    console.log(res?.data?.status, "<====================res?.data?.status");
                    if (res.status) {
                        if (res?.data?.status == "COMPLETED") {
                            Toast.show({
                                type: 'success',
                                text1: res?.data?.status,
                            });
                            navigation.navigate('PlanPage');
                        }
                        else if (res?.data?.status == "FAILED") {
                            Toast.show({
                                type: 'error',
                                text1: res?.data?.status,
                            });
                            navigation.navigate('PlanPage');
                        }
                    }
                })
                .catch((err) => {
                    console.log(err);
                })
        }, 5000);

        return () => clearInterval(interval);
    }, []);
    return (
        <View style={styles.container}>
            <WebView source={{ uri: data?.url }} style={styles.webview} />
            <Toast ref={(ref) => Toast.setRef(ref)} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    webview: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    },
});

export default Payment;
