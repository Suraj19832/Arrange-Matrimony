import { useContext, useState } from 'react';
import { AppContext } from '../../../config/AppContext';
import mainApi from '../../../utils/MainApi';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { FirstLetterUppercase } from '../../../utils/utils';

const useContactForm = () => {
  const { userData } = useContext(AppContext);
  const navigation = useNavigation();
  console.log(userData, "<====");
  const [mobileNumber, setMobileNumber] = useState(userData?.mobile_no);
  const [name, setName] = useState(`${FirstLetterUppercase(userData?.first_name)} ${FirstLetterUppercase(userData?.middle_name)} ${FirstLetterUppercase(userData?.last_name)}`);
  const [email, setEmail] = useState(userData?.email);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [errorMessages, setErrorMessages] = useState({
    nameError: '',
    emailError: '',
    messageError: '',
    mobileNumber: '',
  });
  const [isLoading, setIsLoading] = useState(false);


  const handleName = e => {
    setName(e);
    setErrorMessage('');
    setErrorMessages({ nameError: '' });
  };
  const handleEmail = e => {
    setEmail(e);
    setErrorMessage('');
    setErrorMessages({ emailError: '' });
  };
  const handleMobile = e => {
    setMobileNumber(e);
    setErrorMessage('');
    setErrorMessages({ mobileNumber: '' });
  };
  const handleMessage = e => {
    setMessage(e);
    setErrorMessage('');
    setErrorMessages({ messageError: '' });
  };
  const handleSubmit = () => {
    setIsLoading(true);
    if (handleValidation()) {
      mainApi.contactUs({
        message: message,
        mobile: mobileNumber,
        email: email,
        name: name
      })
        .then((res) => {
          if (res?.status) {
            // alert("Submitted successfully");
            Toast.show({
              type: 'success',
              text1: "Submitted successfully",
              visibilityTime: 4000,
              position: 'top', // 'top' or 'bottom'
              topOffset: 30,
              // text2: 'This is some something 👋'
            });
            setIsLoading(false);
            navigation.navigate("BottomNavigation")
          }
        })
        .catch((err) => {
          console.log(err);
          setIsLoading(false);
        })
      console.log('submit',
        {
          message: message,
          mobile: mobileNumber,
          email: email,
          name: name
        }
      );
    } else {
      console.log('error');
    }
  };
  const handleValidation = () => {
    switch (true) {
      case name === '' && mobileNumber === '' && email === '' && message === '':
        setErrorMessage('This field is required.');
        setIsLoading(false);
        return false;
      case name === '':
        setErrorMessages({ nameError: 'Name is required.' });
        setIsLoading(false);
        return false;
      case mobileNumber === '':
        setErrorMessages({ mobileNumber: 'Mobile number is required.' });
        setIsLoading(false);
        return false;
      case !/^[6-9]\d{9}$/.test(mobileNumber):
        setErrorMessages({ mobileNumber: 'Invalid mobile number.' });
        setIsLoading(false);
        return false;
      case email === '':
        setErrorMessages({ emailError: 'Email is required.' });
        setIsLoading(false);
        return false;
      case ! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email):
        setErrorMessages({ emailError: 'Invalid email.' });
        setIsLoading(false);
        return false;
      case message === '':
        setErrorMessages({ messageError: 'Message is required.' });
        setIsLoading(false);
        return false;
      default:
        return true;
    }
  };

  return {
    mobileNumber,
    name,
    email,
    message,
    handleEmail,
    handleMessage,
    handleMobile,
    handleName,
    handleSubmit,
    errorMessage,
    isLoading,
    errorMessages,
  };
};

export default useContactForm;
