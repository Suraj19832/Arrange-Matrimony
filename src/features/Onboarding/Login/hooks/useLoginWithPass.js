import { useNavigation } from '@react-navigation/native';
import { useContext, useState } from 'react';
import mainApi from '../../../../utils/MainApi';
import { writeData } from '../../../../utils/utils';
import { AppContext } from '../../../../config/AppContext';
import Toast from 'react-native-toast-message';

const useLoginWithPass = () => {
  const navigation = useNavigation();
  const [mobileNumber, setMobileNumber] = useState(null);
  const [password, setPassword] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { setIsLoggedIn } = useContext(AppContext);
  const [validationError, setValidationError] = useState({});
  const errors = {};

  function validateData() {
    if (mobileNumber == null) {
      errors.mobileNumber = "Mobile number is required";
    }
    if (mobileNumber == "") {
      errors.mobileNumber = "Mobile number is required";
    }
    // if (mobileNumber != "") {
    //   if (mobileNumber?.length < 10) {
    //     errors.mobileNumber = "Mobile number should be 10 digit";
    //   }
    // }
    if (password == null) {
      errors.password = "Password is required";
    }
    if (password == "") {
      errors.password = "Password is required";
    }

    setValidationError({});

    if (Object.keys(errors)?.length > 0) {
      setValidationError(errors);

      return false;
    }

    return true;
  }
  const handleMobileInput = e => {
    setMobileNumber(e);
  };
  const handlePasswordInput = e => {
    setPassword(e);
  };
  const handleSignIn = () => {
    if (validateData()) {
      let obj = {
        mobile: mobileNumber,
        password: password
      }
      setIsLoading(true);
      mainApi.login(obj)
        .then((res) => {
          if (res?.status) {
            setIsLoading(false);
            writeData("token", res?.data?.access_token);
            setIsLoggedIn(true)
            // navigation.navigate('BottomNavigation');
          }
          else {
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
            }
            else if (res?.errors?.password) {
              // alert(res?.errors?.password)
              Toast.show({
                type: 'error',
                text1: res?.errors?.password,
                visibilityTime: 4000,
                position: 'top', // 'top' or 'bottom'
                topOffset: 30,
                // text2: 'This is some something 👋'
              });
            }
            else {
              // alert("Something went wrong");
              Toast.show({
                type: 'error',
                text1: "Something went wrong",
                visibilityTime: 4000,
                position: 'top', // 'top' or 'bottom'
                topOffset: 30,
                // text2: 'This is some something 👋'
              });
            }
            setIsLoading(false);
          }
        })
        .catch((err) => {
          console.log(err, "<--err")
          // alert(err?.errors);
          Toast.show({
            type: 'error',
            text1: err?.errors,
            visibilityTime: 4000,
            position: 'top', // 'top' or 'bottom'
            topOffset: 30,
            // text2: 'This is some something 👋'
          });
          setIsLoading(false);
        })
    }
  };
  const handleLoginViaMobile = () => {
    navigation.navigate('LoginWithOtp');
  };
  const handleNavigateToRegister = () => {
    navigation.navigate('AppIntroSlider');
  };

  return {
    mobileNumber,
    password,
    isLoading,
    handleMobileInput,
    handleSignIn,
    handlePasswordInput,
    handleLoginViaMobile,
    handleNavigateToRegister,
    validationError
  };
};

export default useLoginWithPass;
