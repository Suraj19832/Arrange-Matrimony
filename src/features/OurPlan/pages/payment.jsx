// import React, { useState } from "react";
// import { Text, View, SafeAreaView, ScrollView, Platform, TextInput, Button, StyleSheet } from "react-native";
// import PhonePePaymentSDK from 'react-native-phonepe-pg';
// import mainApi from "../../../utils/MainApi";

// const Payment = () => {
//     const [requestBody, setRequestBody] = useState(JSON.stringify({
//         amount: "100.00",
//         currency: "INR",
//         orderId: "ORDER12345",
//         description: "Payment for Order #12345",
//         merchantId: 'PGTESTPAYUAT115',
//         transactionId: "TRANSACTION12345",
//         callbackUrl: "https://webhook.site/callback-url"
//     }));
//     const [merchantId, setMerchantId] = useState('PGTESTPAYUAT115');
//     const [appId, setAppId] = useState(null);
//     const [checksum, setChecksum] = useState('');
//     const [openEnvironment, setOpenEnvironment] = useState(false);
//     const [environmentDropDownValue, setEnvironmentValue] = useState('SANDBOX');
//     const [environments, setEnvironment] = useState([
//         { label: 'SANDBOX', value: 'SANDBOX' },
//         { label: 'PRODUCTION', value: 'PRODUCTION' }
//     ]);
//     const [packageName, setPackageName] = useState('com.arrangematrimony');
//     const [callbackURL, setCallbackURL] = useState('https://webhook.site/callback-url');
//     const [saltIndex, setSaltIndex] = useState(1);
//     const [saltKey, setSaltKey] = useState('f94f0bb9-bcfb-4077-adc0-3f8408a17bf7');
//     const [phonePeAppInstalled, setPhonePeAppInstalled] = useState(false);
//     const [gPayAppInstalled, setGPayAppInstalled] = useState(false);
//     const [paytmAppInstalled, setPaytmAppInstalled] = useState(false);
//     const [message, setMessage] = useState('Message: ');

//     const handleStartTransaction = async () => {
//         // const response = await fetch('https://api.example.com/get-payment-url');
//         // const json = await response.json();
//         // const { url, merchant_transaction_id } = json.data;
//         mainApi.getPlan({
//             amount: "1000",
//             plan_id: "1",
//         })
//             .then((res) => {
//                 console.log(res, "<=================");
//                 if (res?.status) {
//                     PhonePePaymentSDK.startTransaction(
//                         // res?.data?.url,
//                         // res?.data?.merchant_transaction_id,
//                         // packageName,
//                         // callbackURL
//                         {
//                             body: requestBody,
//                             checkSum: checksum,
//                             packageName: null,
//                             appSchema: null
//                         }
//                     )
//                         .then(a => {
//                             setMessage(JSON.stringify(a));
//                         })
//                         .catch(error => {
//                             setMessage("error:" + error.message);
//                         });
//                 }
//             })
//             .catch((err) => {
//                 console.log(err);
//             })

//     };

//     const initPhonePeSDK = () => {
//         PhonePePaymentSDK.init(
//             environmentDropDownValue,
//             merchantId,
//             appId,
//             true
//         )
//             .then(result => {
//                 setMessage("Message: SDK Initialisation ->" + JSON.stringify(result));
//             })
//             .catch(error => {
//                 setMessage("error:" + error.message);
//             });
//     };

//     const handleIsPhonePeAppInstalled = () => {
//         PhonePePaymentSDK.isPhonePeInstalled()
//             .then(a => {
//                 setPhonePeAppInstalled(a);
//                 if (a) {
//                     setMessage("Message: PhonePe App Installed")
//                 } else {
//                     setMessage("Message: PhonePe App Unavailable")
//                 }
//             })
//             .catch(error => {
//                 setMessage("error:" + error.message);
//             });
//     };

//     const handleIsGPayAppInstalled = () => {
//         PhonePePaymentSDK.isGPayAppInstalled()
//             .then(a => {
//                 setGPayAppInstalled(a);
//                 if (a) {
//                     setMessage("Message: Gpay App Installed")
//                 } else {
//                     setMessage("Message: Gpay App Unavailable")
//                 }
//             })
//             .catch(error => {
//                 setMessage("error:" + error.message);
//             });
//     };

//     const handleIsPaytmInstalled = () => {
//         PhonePePaymentSDK.isPaytmAppInstalled()
//             .then(a => {
//                 setPaytmAppInstalled(a);
//                 if (a) {
//                     setMessage("Message: Paytm App Installed")
//                 } else {
//                     setMessage("Message: Paytm App Unavailable")
//                 }
//             })
//             .catch(error => {
//                 setMessage("error:" + error.message);
//             });
//     };

//     const getPackageSignatureForAndroid = () => {
//         if (Platform.OS === 'android') {
//             PhonePePaymentSDK.getPackageSignatureForAndroid()
//                 .then(packageSignture => {
//                     setMessage(JSON.stringify(packageSignture));
//                 })
//                 .catch(error => {
//                     setMessage("error:" + error.message);
//                 });
//         }
//     };

//     const getUpiAppsForAndroid = () => {
//         if (Platform.OS === 'android') {
//             PhonePePaymentSDK.getUpiAppsForAndroid()
//                 .then(upiApps => {
//                     if (upiApps != null)
//                         setMessage(JSON.stringify(JSON.parse(upiApps)));
//                 }).catch(error => {
//                     setMessage("error:" + error.message);
//                 });
//         }
//     };

//     return (
//         <SafeAreaView>
//             <View style={style.container}>
//                 <ScrollView>
//                     <Text style={{ color: "red", textAlign: "center", fontSize: 25 }} onPress={initPhonePeSDK}>
//                         Init SDK
//                     </Text>

//                     <Text style={{ color: "red", textAlign: "center", fontSize: 25 }} onPress={handleStartTransaction}>
//                         Start Transaction
//                     </Text>

//                     <Text style={{ color: "blue", textAlign: "center" }}>{message}</Text>
//                 </ScrollView>
//             </View>
//         </SafeAreaView>
//     );
// };

// export default Payment;

// const style = StyleSheet.create({
//     container: {
//         display: "flex",
//         justifyContent: 'flex-start',
//         marginHorizontal: 4,
//         marginVertical: 4,
//         backgroundColor: 'white',
//         padding: 8,
//     },
//     bckView: {
//         flexDirection: 'row',
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     button: {
//         flex: 1,
//         alignItems: 'center',
//         justifyContent: 'space-between',
//         margin: 4,
//         padding: 8,
//         borderRadius: 4,
//         elevation: 3,
//         backgroundColor: 'purple',
//     },
//     buttonText: {
//         fontSize: 16,
//         lineHeight: 21,
//         fontWeight: 'bold',
//         letterSpacing: 0.25,
//         color: 'white',
//     },
//     title: {
//         textAlign: 'center',
//         marginVertical: 4,
//     },
//     heading: {
//         marginVertical: 8,
//         backgroundColor: "white",
//         borderColor: 'purple',
//         borderWidth: 1,
//         borderRadius: 20,
//         paddingVertical: 8,
//         textAlign: 'center',
//         color: "purple",
//     },
//     fixToText: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//     },
//     separator: {
//         marginVertical: 4,
//         borderBottomColor: '#737373',
//         borderBottomWidth: StyleSheet.hairlineWidth,
//     },
//     dropdown: {
//         height: 50,
//         borderColor: 'purple',
//         borderWidth: 1,
//         borderRadius: 8,
//         marginVertical: 4,
//         padding: 8,
//     },
//     icon: {
//         marginRight: 4,
//     },
//     centerLabel: {
//         textAlign: "center",
//         fontSize: 14,
//         alignContent: "center",
//     },
//     label: {
//         position: 'absolute',
//         left: 22,
//         top: 8,
//         zIndex: 999,
//         paddingHorizontal: 8,
//         fontSize: 14,
//     },
//     placeholderStyle: {
//         fontSize: 16,
//     },
//     selectedTextStyle: {
//         fontSize: 16,
//     },
//     iconStyle: {
//         width: 20,
//         height: 20,
//     },
//     inputSearchStyle: {
//         height: 40,
//         fontSize: 16,
//     },
// });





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
