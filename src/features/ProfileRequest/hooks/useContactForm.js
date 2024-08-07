import { useContext, useState } from 'react';
import { AppContext } from '../../../config/AppContext';
import mainApi from '../../../utils/MainApi';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { launchImageLibrary } from 'react-native-image-picker';
import * as mime from "react-native-mime-types";


export const getFileData = (obj = {}) => {
  let uri = obj?.assets ? obj?.assets[0]?.uri : obj?.uri;

  let arr = uri.split("/");
  let fileName = arr[arr.length - 1];

  return {
    uri: uri,
    name: fileName,
    type: mime.lookup(fileName),
  };
};



const useContactForm = () => {
  const { userData } = useContext(AppContext);
  const navigation = useNavigation();
  const [customerId, setCustomerId] = useState(userData?.customer_id);
  const [brideGroomName, setBrideGroomName] = useState("");
  const [brideGroomFatherName, setBrideGroomFatherName] = useState("");
  const [marraigeDate, setMarraigeDate] = useState('Marriage Probable Date');
  const [narration, setNarration] = useState('');
  const [fromArrangeMatrimony, setFromArrangeMatrimonye] = useState("Y");
  const [marraigePhoto, setMarraigePhoto] = useState(null);
  const [marraigeCertificate, setMarraigeCertificate] = useState(null);
  const [marraigeInvitation, setMarraigeInvitation] = useState(null);
  const [marraigePhotoOriginal, setMarraigePhotoOriginal] = useState(null);
  const [marraigeCertificateOriginal, setMarraigeCertificateOriginal] = useState(null);
  const [marraigeInvitationOriginal, setMarraigeInvitationOriginal] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [errorMessages, setErrorMessages] = useState({
    custIdError: '',
    brodeGroomNameError: '',
    brideGroomFatherName: '',
    marraigeDateError: '',
    marraigePhotoError: '',
    marraigeInvitationError: '',
    marraigeCertificateError: '',
    narrationError: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleNarration = e => {
    setNarration(e);
    setErrorMessage('');
    setErrorMessages({ ...errorMessages, narrationError: '' });
  };

  const HandleYesNo = (data) => {
    setFromArrangeMatrimonye(data);
  };

  const handleBrideGroomName = e => {
    setBrideGroomName(e);
    setErrorMessage('');
    setErrorMessages({ ...errorMessages, brodeGroomNameError: '' });
  };

  const handleMarraigeDate = (selectedDate) => {
    const currentDate = selectedDate;
    setMarraigeDate(currentDate);
    setErrorMessage('');
    setErrorMessages({ ...errorMessages, marraigeDateError: '' });
  };

  const handleBrideGroomFatherName = e => {
    setBrideGroomFatherName(e);
    setErrorMessage('');
    setErrorMessages({ ...errorMessages, brideGroomFatherName: '' });
  };

  const HandleSelectMarraigePhoto = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: false,
      },
      (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('ImagePicker Error: ', response.errorMessage);
        } else {
          setMarraigePhoto(response.assets[0].uri);
          setMarraigePhotoOriginal(getFileData(response))
        }
      },
    );
  };

  const HandleSelectMarraigeCertificate = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: false,
      },
      (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('ImagePicker Error: ', response.errorMessage);
        } else {
          setMarraigeCertificate(response.assets[0].uri);
          setMarraigeCertificateOriginal(getFileData(response))
        }
      },
    );
  };

  const HandleSelectMarraigeInvitation = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: false,
      },
      (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          console.log('ImagePicker Error: ', response.errorMessage);
        } else {
          setMarraigeInvitation(response.assets[0].uri);
          setMarraigeInvitationOriginal(getFileData(response))
        }
      },
    );
  };


  const handleSubmit = () => {
    setIsLoading(true);
    if (handleValidation()) {
      mainApi.userDeactivate({
        customer_id: customerId,
        bride_or_groom_name: brideGroomName,
        bride_or_groom_father_name: brideGroomFatherName,
        marriage_photo: marraigePhotoOriginal,
        invitation_card: marraigeInvitationOriginal,
        marriage_certificate: marraigeCertificateOriginal,
        contact_by_am: fromArrangeMatrimony,
        marriage_probable_date: marraigeDate,
        narration: narration,
      })
        .then((res) => {
          console.log(res,"<===========RESPONSE");
          
          if (res?.status) {
            Toast.show({
              type: 'success',
              text1: "Submitted successfully",
              visibilityTime: 4000,
              position: 'top',
              topOffset: 30,
            });
            setIsLoading(false);
            navigation.navigate("BottomNavigation")
          }
        })
        .catch((err) => {
          console.log(err,"<===========ERROR");
          setIsLoading(false);
        })
    } else {
      setIsLoading(false);
    }
  };

  const handleValidation = () => {
    let valid = true;
    let errors = {
      custIdError: '',
      brodeGroomNameError: '',
      brideGroomFatherName: '',
      marraigeDateError: '',
      marraigePhotoError: '',
      marraigeInvitationError: '',
      marraigeCertificateError: '',
      narrationError: ''
    };

    if (!customerId) {
      errors.custIdError = 'Customer ID is required.';
      valid = false;
    }

    if (!brideGroomName) {
      errors.brodeGroomNameError = 'Bride/Groom Name is required.';
      valid = false;
    }

    if (!brideGroomFatherName) {
      errors.brideGroomFatherName = 'Bride/Groom Father\'s Name is required.';
      valid = false;
    }

    if (!marraigeDate) {
      errors.marraigeDateError = 'Marriage Date is required.';
      valid = false;
    }

    if (!marraigePhoto) {
      errors.marraigePhotoError = 'Marriage Photo is required.';
      valid = false;
    }

    if (!marraigeInvitation) {
      errors.marraigeInvitationError = 'Marriage Invitation is required.';
      valid = false;
    }

    if (!marraigeCertificate) {
      errors.marraigeCertificateError = 'Marriage Certificate is required.';
      valid = false;
    }

    if (!narration) {
      errors.narrationError = 'Narration is required.';
      valid = false;
    }

    setErrorMessages(errors);
    return valid;
  };

  return {
    customerId,
    brideGroomName,
    brideGroomFatherName,
    marraigeDate,
    fromArrangeMatrimony,
    marraigeCertificate,
    marraigeInvitation,
    marraigePhoto,
    narration,
    handleBrideGroomName,
    handleMarraigeDate,
    handleBrideGroomFatherName,
    handleSubmit,
    handleNarration,
    HandleSelectMarraigeCertificate,
    HandleSelectMarraigePhoto,
    HandleSelectMarraigeInvitation,
    HandleYesNo,
    errorMessage,
    isLoading,
    errorMessages,
  };
};

export default useContactForm;
