import { useNavigation } from '@react-navigation/native';
import { useContext, useState } from 'react';
import mainApi from '../../../../utils/MainApi';
import { writeData } from '../../../../utils/utils';
import { AppContext } from '../../../../config/AppContext';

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
    if (mobileNumber != "") {
      if (mobileNumber?.length < 10) {
        errors.mobileNumber = "Mobile number should be 10 digit";
      }
    }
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
              alert(res?.errors?.mobile);
            }
            else if (res?.errors?.password) {
              alert(res?.errors?.password)
            }
            else {
              alert("Something went wrong")
            }
            setIsLoading(false);
          }
        })
        .catch((err) => {
          console.log(err, "<--err")
          alert(err?.errors);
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
