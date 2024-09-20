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
import {Alert} from 'react-native';

const useLoginWithOtpVerify = data => {
  // console.log(data, 'OOOOOOOOOOOOOOOOOOO');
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
  const [verificationId, setVerificationId] = useState('');
  console.log(otpValue);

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
    console.log(data, '>>>>>>>>>>>>>>>');
    // console.log(data.otp.otp, otpValue)
    // return;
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
              setIsLoading(false);
              writeData('token', res?.data?.access_token);
              navigation.navigate('OtpVerifiedPage');
            } else {
              setIsLoading(false);
              Toast.show({
                type: 'error',
                text1: res?.errors?.otp || 'error',
                visibilityTime: 4000,
                position: 'top', // 'top' or 'bottom'
                topOffset: 30,
              });
            }
          })
          .catch(err => {
            console.log(err);
            setIsLoading(false);
          });
      } else if (data?.otp?.otp === otpValue) {
        mainApi
          .register(data?.data)
          .then(res => {
            if (res?.status) {
              writeData('token', res?.data?.access_token);
              setIsLoading(false);
              navigation.navigate('OtpVerifiedPage', {
                direction: 'registration',
              });
            } else {
              // console.log(res?.errors.mobile)
              Toast.show({
                type: 'error',
                text1: res?.errors.mobile || res?.message,
                visibilityTime: 4000,
                position: 'top', // 'top' or 'bottom'
                topOffset: 30,
              });
            }
          })
          .catch(err => {
            console.log(err, '=======>err from the resgister api');
            setIsLoading(false);
          });
      } else {
        Toast.show({
          type: 'error',
          text1: "otp doesn't matched",
          visibilityTime: 4000,
          position: 'top', // 'top' or 'bottom'
          topOffset: 30,
        });
        console.log('data.data.logindata.data.login');
      }
    } catch (err) {
      // handleError(err);
      console.log(err, '<=============ERR');
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const HandleResendOtp = () => {
    setIsLoading(true);
    if (data?.login) {
      const obj = {
        mobile: data?.mobile,
      };
      mainApi
        .verifyOTP(obj)
        .then(res => {
          // console.log(res, 'response from otp');
          navigation.navigate('OtpVerify', {
            res: res,
            mobile: data?.mobile,
            login: true,
          });
          setIsLoading(false);
        })
        .catch(err => {
          console.log(err, 'err from otp response');
          Toast.show({
            type: 'error',
            text1: 'error',
            visibilityTime: 4000,
            position: 'top', // 'top' or 'bottom'
            topOffset: 30,
          });
          setIsLoading(false);
        });
    } else {
      //registration time
      const obj = {
        mobile: data?.data?.mobile,
      };
      mainApi
        .registerOtp(obj)
        .then(res => {
          // console.log(res, 'response from otp');
          navigation.navigate('OtpVerify', {data: data?.data, otp: res});
          setIsLoading(false);
        })
        .catch(err => {
          console.log(err, 'err from otp response');
          Toast.show({
            type: 'error',
            text1: 'error',
            visibilityTime: 4000,
            position: 'top', // 'top' or 'bottom'
            topOffset: 30,
          });
          setIsLoading(false);
        });
    }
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
