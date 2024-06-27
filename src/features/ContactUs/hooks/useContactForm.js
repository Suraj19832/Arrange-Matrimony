import { useContext, useState } from 'react';
import { AppContext } from '../../../config/AppContext';
import mainApi from '../../../utils/MainApi';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const useContactForm = () => {
  const { userData } = useContext(AppContext);
  const navigation = useNavigation();
  console.log(userData, "<====");
  const [mobileNumber, setMobileNumber] = useState(userData?.mobile);
  const [name, setName] = useState(`${userData?.first_name} ${userData?.middle_name} ${userData?.last_name}`);
  const [email, setEmail] = useState(userData?.email);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [errorMessages, setErrorMessages] = useState({
    nameError: '',
    emailError: '',
    messageError: '',
    mobileNumber: '',
  });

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
    if (handleValidation()) {
      mainApi.contactUs({
        message: message,
        mobile: mobileNumber,
        email: email,
        name: name
      })
        .then((res) => {
          if (res?.status) {
            alert("Submitted successfully");
            navigation.navigate("BottomNavigation")
          }
        })
        .catch((err) => {
          console.log(err);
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
        return false;
      case name === '':
        setErrorMessages({ nameError: 'Name is required.' });
        return false;
      case mobileNumber === '':
        setErrorMessages({ mobileNumber: 'Mobile number is required.' });
        return false;
      case !/^[6-9]\d{9}$/.test(mobileNumber):
        setErrorMessages({ mobileNumber: 'Invalid mobile number.' });
        return false;
      case email === '':
        setErrorMessages({ emailError: 'Email is required.' });
        return false;
      case ! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email):
        setErrorMessages({ emailError: 'Invalid email.' });
        return false;
      case message === '':
        setErrorMessages({ messageError: 'Message is required.' });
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
    errorMessages,
  };
};

export default useContactForm;
