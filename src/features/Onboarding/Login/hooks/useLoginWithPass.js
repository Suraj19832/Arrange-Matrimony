import { useNavigation } from '@react-navigation/native';
import { useContext, useState } from 'react';
import mainApi from '../../../../utils/MainApi';
import { writeData } from '../../../../utils/utils';
import { AppContext } from '../../../../config/AppContext';

const useLoginWithPass = () => {
  const navigation = useNavigation();
  const [mobileNumber, setMobileNumber] = useState(null);
  const [password, setPassword] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { setIsLoggedIn } = useContext(AppContext);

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
    setIsLoading(true);
    mainApi.login(obj)
      .then((res) => {
        if (res?.status) {
          setIsLoading(false);
          writeData("token", res?.data?.access_token);
          setIsLoggedIn(true)
          // navigation.navigate('BottomNavigation');
        }
        else {
          if(res?.errors?.mobile){
            alert(res?.errors?.mobile);
          }
          else if(res?.errors?.password){
            alert(res?.errors?.password)
          }
          else{
            alert("Something went wrong")
          }
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.log(err, "<--err")
        alert(err?.errors);
        setIsLoading(false);
      })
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
    isLoading,
    handleMobileInput,
    handleSignIn,
    handlePasswordInput,
    handleLoginViaMobile,
    handleNavigateToRegister,
  };
};

export default useLoginWithPass;
