import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import auth from '@react-native-firebase/auth';
import {readData} from '../../../../utils/utils';
import {Alert} from 'react-native';
import Toast from 'react-native-toast-message';

const useRegistration = () => {
  const navigation = useNavigation();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState({});
  const [isDisabledButton, setIsDisabledButton] = useState(true); // TODO - handle proper validation
  const [isLoading, setIsLoading] = useState(false);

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

  function validateData() {
    const errors = {};
    if (firstName == null) {
      errors.firstName = 'First Name is required';
    }
    if (firstName == '') {
      errors.firstName = 'First Name is required';
    }
    if (lastName == null) {
      errors.lastName = 'Last Name is required';
    }
    if (lastName == '') {
      errors.lastName = 'Last Name is required';
    }
    if (mobile == null) {
      errors.mobile = 'Mobile number is required';
    }
    if (mobile == '') {
      errors.mobile = 'Mobile number is required';
    }
    if (mobile != '') {
      if (mobile?.length < 10) {
        errors.mobile = 'Mobile number should be 10 digit';
      }
    }
    let regEmail =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (email == null) {
      errors.email = 'Email is required';
    }
    if (email == '') {
      errors.email = 'Email is required';
    }
    if (email != '') {
      if (!regEmail.test(email)) {
        errors.email = 'Enter valid email';
      }
    }
    if (password == null) {
      errors.password = 'Password is required';
    }
    if (password == '') {
      errors.password = 'Password is required';
    }
    setValidationError({});

    if (Object.keys(errors)?.length > 0) {
      setValidationError(errors);

      return false;
    }

    return true;
  }

  const handleNext = async () => {
    
    if (validateData() === false) {
      return;
    } else {
      setIsDisabledButton(false);
      const martialStatus = await readData('marital_status');
      const gender = await readData('gender');
      setIsLoading(true);
      let obj = {
        marital_status: martialStatus,
        gender: gender,
        first_name: firstName,
        middle_name: '',
        last_name: lastName,
        mobile: mobile,
        email: email,
        password: password,
      };
      navigation.navigate('OtpVerify', {verificationId: "test", data: obj});
      // auth()
      //   .signInWithPhoneNumber(`+91${mobile}`)
      //   .then(id => {
      //     if (id) {
      //       setIsLoading(false);
      //       navigation.navigate('OtpVerify', {verificationId: id, data: obj});
      //     }
      //   })
      //   .catch(error => {
      //     console.log(error, '<><><><>err');
      //     // alert(error);
      //     Toast.show({
      //       type: 'error',
      //       text1: error,
      //       visibilityTime: 4000,
      //       position: 'top', // 'top' or 'bottom'
      //       topOffset: 30,
      //       // text2: 'This is some something 👋'
      //     });
      //   });
      // navigation.navigate('LoginWithPassword', { data: obj });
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
    isDisabledButton,
    isLoading,
    handleFirstName,
    handleLastName,
    handleEmail,
    handleMobileNumber,
    handlePassword,
    handleNext,
    handleNavigateToSignIn,
    validationError,
  };
};
export default useRegistration;
