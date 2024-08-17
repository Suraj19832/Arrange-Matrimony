import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import auth from '@react-native-firebase/auth';
import mainApi from '../../../../utils/MainApi';
import Toast from 'react-native-toast-message';

const useLoginWithOtp = () => {
  const navigation = useNavigation();
  const [mobileNumber, setMobileNumber] = useState('');
  const [validationError, setValidationError] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const errors = {};

  function validateData() {
    if (mobileNumber == null) {
      errors.mobileNumber = 'Mobile number is required';
    }
    if (mobileNumber == '') {
      errors.mobileNumber = 'Mobile number is required';
    }
    if (mobileNumber != '') {
      if (mobileNumber?.length < 10) {
        errors.mobileNumber = 'Mobile number should be 10 digit';
      }
    }

    setValidationError({});

    if (Object.keys(errors)?.length > 0) {
      setValidationError(errors);

      return false;
    }

    return true;
  }

  const handleSignIn = () => {
    if (validateData() === false) {
      return;
    } else {
      setIsLoading(true);
      mainApi
        .verifyLogin({
          mobile: mobileNumber,
        })
        .then(res => {
          setIsLoading(false);
          console.log(res, '<===========');
          if (res?.status) {
            console.log(res, '<========ifffffffffff===');
            auth()
              .signInWithPhoneNumber(`+91${mobileNumber}`)
              .then(id => {
                if (id) {
                  setIsLoading(false);
                  navigation.navigate('OtpVerify', {
                    verificationId: id,
                    login: true,
                    mobile: mobileNumber,
                  });
                }
              })
              .catch(error => {
                setIsLoading(false);
                console.log(error, '<><><><>err');
              });
          } else {
            // alert(res?.errors?.mobile);
            Toast.show({
              type: 'error',
              text1: res?.errors?.mobile,
              visibilityTime: 4000,
              position: 'top', // 'top' or 'bottom'
              topOffset: 30,
              // text2: 'This is some something 👋'
            });
          }
        })
        .catch(err => {
          console.log(err, '<============ERRORRRR');
          setIsLoading(false);
        });
    }
  };

  const handleLoginViaPassword = () => {
    navigation.navigate('LoginWithPassword');
  };

  const handleNavigateToRegister = () => {
    navigation.navigate('AppIntroSlider');
  };
  const handleMobileNumber = e => {
    setMobileNumber(e);
  };
  return {
    mobileNumber,
    handleSignIn,
    handleMobileNumber,
    handleNavigateToRegister,
    validationError,
    isLoading,
    handleLoginViaPassword,
  };
};
export default useLoginWithOtp;
