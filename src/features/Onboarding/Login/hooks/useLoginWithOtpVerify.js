import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import {
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import mainApi from '../../../../utils/MainApi';
import { writeData } from '../../../../utils/utils';
import auth from "@react-native-firebase/auth";


const useLoginWithOtpVerify = (data) => {
  const CELL_COUNT = 6;
  const navigation = useNavigation();
  const [otpValue, setValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingResend, setIsLoadingResend] = useState(false);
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
      setIsLoading(true);
      const credential = await verificationId.confirm(otpValue);
      if (data?.login) {
        mainApi.verifyLogin({
          mobile: data?.mobile
        })
          .then((res) => {
            setIsLoading(false);
            writeData("token", res?.data?.access_token);
            navigation.navigate('OtpVerifiedPage');
          })
          .catch((err) => {
            console.log(err);
          })
      }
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
                  writeData("token", res?.data?.access_token);
                  setIsLoading(false);
                  navigation.navigate('OtpVerifiedPage');
                }
                else {
                  setIsLoading(false);
                }
                console.log(res, "<=====login response");
              })
              .catch((err) => {
                console.log(err, "<=============ewrror");
              })
          }
          else {
            setIsLoading(false);
            if (res?.errors?.mobile) {
              alert(res?.errors?.mobile)
            }
            else {
              alert("Something went wrong")
            }
            console.log(res?.errors?.mobile, "<============= Response ERROR")
          }
        })
        .catch((error) => {
          setIsLoading(false);
          console.log(error?.errors, "<=============ERROR")
        })
    } catch (err) {
      alert(err);
      console.log(err, "<=============ERR")
      setIsLoading(false);
    }
  };

  const HandleResendOtp = () => {
    // setValue("");
    setIsLoadingResend(true);
    console.log(
      data?.login ? 
      data?.mobile : data?.data?.mobile
    )
    try {
      auth()
        .signInWithPhoneNumber(`+91 ${
          data?.login ? 
          data?.mobile : data?.data?.mobile
        }`)
        .then((id) => {
          if (id) {
            console.log(id,"<==========ID FIREBASE");
            setIsLoadingResend(false);
          }
        })
        .catch((error) => {
          setIsLoadingResend(false);
          console.log(error, "<><><><>err")
          alert(error)
        });
    } catch (error) {
      alert(error);
      setIsLoadingResend(false);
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
    isLoading,
    HandleResendOtp,
    isLoadingResend
  };
};
export default useLoginWithOtpVerify;
