import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import mainApi from '../../../../utils/MainApi';

const useLoginWithPass = () => {
  const navigation = useNavigation();
  const [mobileNumber, setMobileNumber] = useState(null);
  const [password, setPassword] = useState(null);

  const handleMobileInput = e => {
    setMobileNumber(e);
  };
  const handlePasswordInput = e => {
    setPassword(e);
  };
  const handleSignIn = () => {
    let obj = {
      mobile: mobileNumber,
      password: password
    }
    mainApi.register(obj)
      .then((res) => {
        console.log(res, "<-------------RESPONSE")
        // navigation.navigate('OtpVerifiedPage');
      })
      .catch((err) => {
        console.log(err, "<-------------ERROR")
      })
    navigation.navigate('BottomNavigation');
  };
  const handleLoginViaMobile = () => {
    navigation.navigate('LoginWithOtp');
  };
  const handleNavigateToRegister = () => {
    navigation.navigate('Register');
  };

  return {
    mobileNumber, 
    password,
    handleMobileInput,
    handleSignIn,
    handlePasswordInput,
    handleLoginViaMobile,
    handleNavigateToRegister,
  };
};

export default useLoginWithPass;
