import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';

const useMartialStatus = () => {
  const martialStatus = [
    {status: 'First Marriage'},
    {status: 'Second Marriage'},
    {status: 'Awaiting Divorced'},
    {status: 'Widowed'},
  ];
  const navigation = useNavigation();
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectGender, setSelectedGender] = useState('');
  const handleSelectedStatus = item => setSelectedStatus(item);
  const checkIsSelected = item => {
    return item === selectedStatus;
  };

  const handleSelectGender = item => {
    setSelectedGender(item);
  };
  const handleNextSelectGender = () => {
    navigation.navigate('Register');
  };
  return {
    selectedStatus,
    selectGender,
    martialStatus,
    checkIsSelected,
    handleSelectedStatus,
    handleSelectGender,
    handleNextSelectGender,
  };
};

export default useMartialStatus;
