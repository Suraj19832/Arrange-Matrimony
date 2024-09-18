import {useNavigation} from '@react-navigation/native';
import {useEffect, useState} from 'react';
import {
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import mainApi from '../../../../utils/MainApi';
import {writeData} from '../../../../utils/utils';
import auth from '@react-native-firebase/auth';
import Toast from 'react-native-toast-message';

const useLoginWithOtpVerify = data => {
  // console.log(data,"OOOOOOOOOOOOOOOOOOOO")
  const CELL_COUNT = 6;
  const navigation = useNavigation();
  const [otpValue, setValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingResend, setIsLoadingResend] = useState(false);
  const codeFieldRef = useBlurOnFulfill({otpValue, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    otpValue,
    setValue,
  });
  // console.log(otpValue,"??????????;;,",data?.mobile)
  const [verificationId, setVerificationId] = useState('');

  useEffect(() => {
    setVerificationId(data.verificationId);
  }, []);

  const handleError = error => {
    let message;
    switch (error.code) {
      case 'auth/invalid-verification-code':
        message = 'Wrong OTP Entered';
        break;
      case 'auth/missing-verification-code':
        message = 'Please enter the 6 digit OTP';
        break;
      case 'auth/invalid-verification-id':
        message =
          'The verification ID used to create the phone auth credential is invalid.';
        break;
      case 'auth/missing-verification-id':
        message =
          'The phone auth credential was created with an empty verification ID.';
        break;
      case 'auth/too-many-requests':
        message =
          'We have blocked all requests from this device due to unusual activity. Please try again later.';
        break;
      default:
        message = 'Something Went Wrong. Please try again.';
    }
    Toast.show({
      type: 'error',
      text1: message,
      visibilityTime: 4000,
      position: 'top', // 'top' or 'bottom'
      topOffset: 30,
      // text2: 'This is some something 👋'
    });
    // alert(message);
  };

  const handleVerifyOtp = async () => {
    // console.log("kshksk")
    try {
      setIsLoading(true);
      if (data?.login) {
        mainApi
          .verifyLogin({
            mobile: data?.mobile,
            otp: otpValue,
          })
          .then(res => {
            if (res?.status) {
              console.log(res, '||||||||||||||||||||||');
              setIsLoading(false);
              writeData('token', res?.data?.access_token);
              navigation.navigate('OtpVerifiedPage');
            } else {
              Toast.show({
                type: 'error',
                text1: res?.errors?.otp,
                visibilityTime: 4000,
                position: 'top', // 'top' or 'bottom'
                topOffset: 30,
                // text2: 'This is some something 👋'
              });
            }
          })
          .catch(err => {
            console.log(err);
          });
      }
      mainApi
        .register(data.data)
        .then(res => {
          if (res?.status) {
            let obj = {
              mobile: data?.data?.mobile,
              password: data?.data?.password,
            };
            mainApi
              .login(obj)
              .then(res => {
                if (res?.status) {
                  writeData('token', res?.data?.access_token);
                  setIsLoading(false);
                  navigation.navigate('OtpVerifiedPage');
                } else {
                  setIsLoading(false);
                }
                // console.log(res, "<=====login response");
              })
              .catch(err => {
                console.log(err, '<=============ewrror');
              });
          } else {
            setIsLoading(false);
            if (res?.errors?.mobile) {
              // alert(res?.errors?.mobile);
              Toast.show({
                type: 'error',
                text1: res?.errors?.mobile,
                visibilityTime: 4000,
                position: 'top', // 'top' or 'bottom'
                topOffset: 30,
                // text2: 'This is some something 👋'
              });
            } else {
              // alert("Something went wrong");
              Toast.show({
                type: 'error',
                text1: 'Something went wrong',
                visibilityTime: 4000,
                position: 'top', // 'top' or 'bottom'
                topOffset: 30,
                // text2: 'This is some something 👋'
              });
            }
            // console.log(res?.errors?.mobile, "<============= Response ERROR")
          }
        })
        .catch(error => {
          setIsLoading(false);
          console.log(error?.errors, '<=============ERROR');
        });
    } catch (err) {
      // alert(err);
      // if (err.code === 'auth/invalid-verification-code') {
      //   alert('The verification code from SMS/TOTP is invalid. Please check and enter the correct verification code again.');
      // } else {
      //   alert(err.message);  // Or handle other errors
      // }
      handleError(err);
      console.log(err, '<=============ERR');
      setIsLoading(false);
    }
  };

  const HandleResendOtp = () => {
    // setValue("");
    Toast.show({type: 'sucess', text1: 'OTP verified'});
    // setIsLoadingResend(true);
    // console.log(
    //   data?.login ?
    //     data?.mobile : data?.data?.mobile
    // )
    // try {
    //   Toast.show({type})
    //   // auth()
    //   //   .signInWithPhoneNumber(`+91 ${data?.login ?
    //   //     data?.mobile : data?.data?.mobile
    //   //     }`)
    //   //   .then((id) => {
    //   //     if (id) {
    //   //       console.log(id, "<==========ID FIREBASE");
    //   //       setIsLoadingResend(false);
    //   //     }
    //   //   })
    //   //   .catch((error) => {
    //   //     setIsLoadingResend(false);
    //   //     console.log(error, "<><><><>err")
    //   //     // alert(error)
    //   //     Toast.show({
    //   //       type: 'error',
    //   //       text1: error,
    //   //       visibilityTime: 4000,
    //   //       position: 'top', // 'top' or 'bottom'
    //   //       topOffset: 30,
    //   //       // text2: 'This is some something 👋'
    //   //     });
    //   //   });
    // } catch (error) {
    //   // alert(error);
    //   Toast.show({
    //     type: 'error',
    //     text1: error,
    //     visibilityTime: 4000,
    //     position: 'top', // 'top' or 'bottom'
    //     topOffset: 30,
    //     // text2: 'This is some something 👋'
    //   });
    //   setIsLoadingResend(false);
    // }
  };
  return {
    otpValue,
    setValue,
    codeFieldRef,
    CELL_COUNT,
    handleVerifyOtp,
    getCellOnLayoutHandler,
    props,
    isLoading,
    HandleResendOtp,
    isLoadingResend,
  };
};
export default useLoginWithOtpVerify;
