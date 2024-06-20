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
      mainApi.register(data.data)
        .then((res) => {
          if (res?.status) {
            let obj = {
              mobile: data?.data?.mobile,
              password: data?.data?.password
            }
            mainApi.login(obj)
              .then((res) => {
                if (res?.status) {
                  navigation.navigate('OtpVerifiedPage');
                }
                console.log(res, "<=====login response");
              })
              .catch((err) => {
                console.log(err, "<=============ewrror");
              })
          }
        })
        .catch((error) => {
          if (error?.messages?.mobile) {
            alert("Mobile number already exist")
          }
          else {
            alert(JSON.stringify(error?.messages))
          }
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
