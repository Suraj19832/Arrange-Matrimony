import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import auth from "@react-native-firebase/auth";


const useLoginWithOtp = () => {
  const navigation = useNavigation();
  const [mobileNumber, setMobileNumber] = useState("");
  const [validationError, setValidationError] = useState({});

  function validateData() {
    const errors = {};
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
    }
    else {
      auth()
        .signInWithPhoneNumber(`+91 ${mobileNumber}`)
        .then((id) => {
          if (id) {
            navigation.navigate('OtpVerify', { verificationId: id });
          }
        })
        .catch((error) => {
          console.log(error, "<><><><>err")
        });
    }
  };
  const handleNavigateToRegister = () => {
    navigation.navigate('Register');
  };
  const handleMobileNumber = e => {
    setMobileNumber(e);
  };
  return {
    mobileNumber,
    handleSignIn,
    handleMobileNumber,
    handleNavigateToRegister,
    validationError
  };
};
export default useLoginWithOtp;
