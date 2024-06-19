import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import {
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import mainApi from '../../../../utils/MainApi';

const useLoginWithOtpVerify = (data) => {
  const CELL_COUNT = 6;
  const navigation = useNavigation();

  const [otpValue, setValue] = useState('');
  const codeFieldRef = useBlurOnFulfill({ otpValue, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    otpValue,
    setValue,
  });
  const [verificationId, setVerificationId] = useState("");

  useEffect(() => {
    setVerificationId(data.verificationId);
  }, []);


  const handleVerifyOtp = async () => {
    try {
      const credential = await verificationId.confirm(otpValue);
      console.log(data.data, "<------------data.obj");
      mainApi.register(data.data)
        .then((res) => {
          console.log(res, "<-------------RESPONSE")
          // navigation.navigate('OtpVerifiedPage');
        })
        .catch((error) => {
          console.log(JSON.stringify(error?.messages), "<-------------ERROR");
          alert(JSON.stringify(error?.messages))
        })
    } catch (err) {
      alert(err);
    }
  };
  return {
    otpValue,
    setValue,
    codeFieldRef,
    CELL_COUNT,
    handleVerifyOtp,
    getCellOnLayoutHandler,
    props,
  };
};
export default useLoginWithOtpVerify;
