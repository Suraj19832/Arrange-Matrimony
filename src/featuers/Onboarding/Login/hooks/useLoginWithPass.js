import {useState} from 'react';

const useLoginWithPass = () => {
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
  };
  const handleLoginViaMobile = () => {
    console.log('pressed in login via mobile');
  };

  return {
    mobileNumber,
    password,
    handleMobileInput,
    handleSignIn,
    handlePasswordInput,
    handleLoginViaMobile,
  };
};

export default useLoginWithPass;
