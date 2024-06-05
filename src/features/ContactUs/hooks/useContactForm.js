import {useState} from 'react';

const useContactForm = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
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
    setErrorMessages({nameError: ''});
  };
  const handleEmail = e => {
    setEmail(e);
    setErrorMessage('');
    setErrorMessages({emailError: ''});
  };
  const handleMobile = e => {
    setMobileNumber(e);
    setErrorMessage('');
    setErrorMessages({mobileNumber: ''});
  };
  const handleMessage = e => {
    setMessage(e);
    setErrorMessage('');
    setErrorMessages({messageError: ''});
  };
  const handleSubmit = () => {
    if (handleValidation()) {
      console.log('submit');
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
        setErrorMessages({nameError: 'Name is required.'});
        return false;
      case mobileNumber === '':
        setErrorMessages({mobileNumber: 'Mobile number is required.'});
        return false;
      case !/^[6-9]\d{9}$/.test(mobileNumber):
        setErrorMessages({mobileNumber: 'Invalid mobile number.'});
        return false;
      case email === '':
        setErrorMessages({emailError: 'Email is required.'});
        return false;
      case message === '':
        setErrorMessages({messageError: 'Message is required.'});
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
