import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

const useLoginWithOtpVerify = () => {
  const CELL_COUNT = 4;
  const navigation = useNavigation();

  const [otpValue, setValue] = useState('');
  const codeFieldRef = useBlurOnFulfill({otpValue, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    otpValue,
    setValue,
  });

  const handleVerifyOtp = () => {
    navigation.navigate('OtpVerifiedPage');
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
