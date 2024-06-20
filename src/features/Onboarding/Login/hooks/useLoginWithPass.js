import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import mainApi from '../../../../utils/MainApi';
import { writeData } from '../../../../utils/utils';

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
    mainApi.login(obj)
      .then((res) => {
        if (res?.status) {
          writeData("token", res?.data?.access_token)
          navigation.navigate('BottomNavigation');
        }
      })
      .catch((err) => {
        console.log(err, "<--err")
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
