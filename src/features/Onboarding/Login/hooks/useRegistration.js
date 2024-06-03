import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';

const useRegistration = () => {
  const navigation = useNavigation();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isDisabledButton, setIsDisabledButton] = useState(true); // TODO - handle proper validation
  const handleFirstName = e => {
    setFirstName(e);
    setIsDisabledButton(false);
  };
  const handleLastName = e => {
    setLastName(e);
    setIsDisabledButton(false);
  };
  const handleMobileNumber = e => {
    setMobileNumber(e);
    setIsDisabledButton(false);
  };
  const handleEmail = e => {
    setEmail(e);
    setIsDisabledButton(false);
  };
  const handlePassword = e => {
    setPassword(e);
    setIsDisabledButton(false);
  };
  const handleShowPassword = () => {
    setIsShowPassword(!isShowPassword);
  };
  const checkValidation = () => {
    if (
      mobile == '' ||
      firstName == '' ||
      lastName == '' ||
      email == '' ||
      password == ''
    ) {
      return true;
    }
    return false;
  };
  const handleNext = () => {
    if (checkValidation()) {
      setIsDisabledButton(false);
      navigation.navigate('LoginWithPassword');
    }
  };
  const handleNavigateToSignIn = () => {
    navigation.navigate('LoginWithPassword');
  };

  return {
    firstName,
    lastName,
    mobile,
    email,
    password,
    isShowPassword,
    isDisabledButton,
    handleFirstName,
    handleLastName,
    handleEmail,
    handleMobileNumber,
    handlePassword,
    handleShowPassword,
    handleNext,
    handleNavigateToSignIn,
  };
};
export default useRegistration;
