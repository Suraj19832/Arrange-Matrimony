import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

const useLoginWithOtp = () => {
  const navigation = useNavigation();
  const [mobileNumber, setMobileNumber] = useState();

  const handleSignIn = () => {
    navigation.navigate('OtpVerify');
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
  };
};
export default useLoginWithOtp;
