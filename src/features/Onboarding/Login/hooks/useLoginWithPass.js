import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';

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
    console.log('pressed in sign in');
    navigation.navigate('BottomNavigation');
  };
  const handleLoginViaMobile = () => {
    console.log('pressed in login via mobile');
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
