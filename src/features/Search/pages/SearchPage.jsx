import {
  BackHandler,
  Dimensions,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {color} from '../../../theme';
import {Header, NormalButton, RNButton} from '../../../components';
import {useNavigation} from '@react-navigation/native';
import RangeSlider from 'rn-range-slider';
import {Search} from '../components';
import AntDesign from 'react-native-vector-icons/AntDesign';
import mainApi from '../../../utils/MainApi';

const Height = Dimensions.get('screen').height;
const Width = Dimensions.get('screen').width;

const renderThumb = () => <View style={styles.thumb} />;
const renderRail = () => <View style={styles.rail} />;
const renderRailSelected = () => <View style={styles.railSelected} />;
const renderLabel = value => <Text style={styles.label}>{value}</Text>;
const renderNotch = () => <View style={styles.notch} />;

const maritalStatus = [
  'Unmarried',
  'Divorced',
  'Widow / Widower',
  'Awaiting divorce',
  'Any',
];

export const SearchPage = () => {
  const navigation = useNavigation();
  const [low, setLow] = useState(0);
  const [high, setHigh] = useState(100);
  const [showCastDropdown, setShowCastDropdown] = useState(false);
  const [showReligionDropdown, setShowReligionDropdown] = useState(false);
  const [selectedCaste, setSelectedCaste] = useState('');
  const [selectedCasteId, setSelectedCasteId] = useState('');
  const [selectedReligion, setSelectedReligion] = useState('');
  const [selectedReligionId, setSelectedReligionId] = useState('');
  const [casteList, setCasteList] = useState([]);
  const [religionList, setReligionList] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [maritalStatusDropdown, setMaritalStatusDropdown] = useState(false);
  const [selectedMaritalStatus, setSelectedMaritalStatus] = useState('');

  // const handleSelectItem = (label) => {
  //   setSelectedItems((prevSelectedItems) => {
  //     if (prevSelectedItems.includes(label)) {
  //       return prevSelectedItems.filter((item) => item !== label);
  //     } else {
  //       return [...prevSelectedItems, label];
  //     }
  //   });
  // };

  const handleSelectItem = label => {
    if (label === 'All') {
      setSelectedItems(prevSelectedItems => {
        if (prevSelectedItems.includes('All')) {
          return [];
        } else {
          return professions?.map(item => item.label);
        }
      });
    } else {
      setSelectedItems(prevSelectedItems => {
        if (prevSelectedItems?.includes(label)) {
          return prevSelectedItems.filter(
            item => item !== label && item !== 'All',
          );
        } else {
          const updatedSelection = [...prevSelectedItems, label];
          if (updatedSelection.length === professions.length - 1) {
            return ['All', ...updatedSelection];
          } else {
            return updatedSelection;
          }
        }
      });
    }
  };

  const professions = [
    {id: '1', label: 'All'},
    {id: '2', label: 'Business'},
    {id: '3', label: 'Private'},
    {id: '4', label: 'Government'},
  ];

  const handleSearch = () => {
    // console.log(selectedItems.includes("All")
    //   ? professions.filter(item => item.label !== "All").map(item => item.label)
    //   : selectedItems, "<=====selectedItems");
    navigation.navigate('SearchResultPage', {
      data: {
        religion_id: selectedReligionId,
        caste_id: selectedCasteId,
        min_age: low,
        max_age: high,
        profession: selectedItems?.includes('All')
          ? professions
              .filter(item => item.label !== 'All')
              .map(item => item.label)
          : selectedItems,
        maritial_status: selectedMaritalStatus,
      },
    });
  };

  useEffect(() => {
    casteListing();
    religionListing();
  }, []);

  const casteListing = () => {
    mainApi
      .casteListing()
      .then(res => {
        setCasteList(res?.data);
      })
      .catch(err => {
        console.log(err);
      });
  };

  const religionListing = () => {
    mainApi
      .religionListing()
      .then(res => {
        setReligionList(res?.data);
      })
      .catch(err => {
        console.log(err);
      });
  };

  const handlePressed = () => {
    navigation.navigate('DrawerNavigation');
  };
  useEffect(() => {
    const backAction = () => {
      navigation.navigate('DrawerNavigation');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Header title={'Search'} isBorderLine onPress={handlePressed} />
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.mainSecondDiv}>
          <View style={styles.cardMainDiv}>
            <Text style={styles.textLabel}>Age</Text>
            <View style={styles.minMaxAge}>
              <Text style={styles.textDesp}>Min {low} Yrs</Text>
              <Text style={styles.textDesp}>Max {high} Yrs</Text>
            </View>

            <RangeSlider
              min={0}
              max={100}
              step={1}
              floatingLabel
              low={low}
              high={high}
              renderThumb={renderThumb}
              renderRail={renderRail}
              renderRailSelected={renderRailSelected}
              renderLabel={renderLabel}
              renderNotch={renderNotch}
              onValueChanged={(low, high) => {
                setLow(low);
                setHigh(high);
              }}
            />
          </View>

          <View style={[styles.cardMainDiv, {marginBottom: 5, marginTop: 20}]}>
            <Text style={styles.textLabel}>Caste</Text>
            <TouchableOpacity
              style={styles.dropDowmMainDiv}
              onPress={() => {
                setShowCastDropdown(!showCastDropdown);
              }}>
              <Text
                style={[
                  styles.textDesp,
                  {
                    marginBottom: 0,
                  },
                ]}>
                {selectedCaste != '' ? selectedCaste : '-- Select --'}
              </Text>
              {showCastDropdown ? (
                <AntDesign
                  name="caretup"
                  size={20}
                  color={color.redColor}
                  style={{paddingLeft: 10}}
                />
              ) : (
                <AntDesign
                  name="caretdown"
                  size={20}
                  color={color.redColor}
                  style={{paddingLeft: 10}}
                />
              )}
            </TouchableOpacity>
          </View>
          {showCastDropdown ? (
            <View style={styles.dropdown}>
              <FlatList
                data={casteList}
                renderItem={({item}) => {
                  return (
                    <Text
                      onPress={() => {
                        setSelectedCaste(item?.caste_name);
                        setSelectedCasteId(item?.caste_id);
                        setShowCastDropdown(false);
                      }}
                      style={styles.dropdownItem}>
                      {item?.caste_name}
                    </Text>
                  );
                }}
                keyExtractor={item => item?.caste_id.toString()}
                nestedScrollEnabled
              />
            </View>
          ) : null}

          <View style={[styles.cardMainDiv, {marginBottom: 5, marginTop: 20}]}>
            <Text style={styles.textLabel}>Religion</Text>

            <TouchableOpacity
              onPress={() => {
                setShowReligionDropdown(!showReligionDropdown);
              }}
              style={styles.dropDowmMainDiv}>
              <Text
                style={[
                  styles.textDesp,
                  {
                    marginBottom: 0,
                  },
                ]}>
                {selectedReligion != '' ? selectedReligion : '-- Select --'}
              </Text>
              {showReligionDropdown ? (
                <AntDesign
                  name="caretup"
                  size={20}
                  color={color.redColor}
                  style={{paddingLeft: 10}}
                />
              ) : (
                <AntDesign
                  name="caretdown"
                  size={20}
                  color={color.redColor}
                  style={{paddingLeft: 10}}
                />
              )}
            </TouchableOpacity>
          </View>

          {showReligionDropdown ? (
            <View style={styles.dropdown}>
              <FlatList
                data={religionList}
                renderItem={({item}) => {
                  return (
                    <Text
                      onPress={() => {
                        setSelectedReligion(item?.religion_name);
                        setSelectedReligionId(item?.religion_id);
                        setShowReligionDropdown(false);
                      }}
                      style={styles.dropdownItem}>
                      {item?.religion_name}
                    </Text>
                  );
                }}
                keyExtractor={item => item?.religion_id.toString()}
                nestedScrollEnabled
              />
            </View>
          ) : null}
          {/* material status*/}
          <View style={[styles.cardMainDiv, {marginBottom: 5, marginTop: 20}]}>
            <Text style={styles.textLabel}>Marital Status</Text>

            <TouchableOpacity
              onPress={() => {
                setMaritalStatusDropdown(!maritalStatusDropdown);
              }}
              style={styles.dropDowmMainDiv}>
              <Text
                style={[
                  styles.textDesp,
                  {
                    marginBottom: 0,
                  },
                ]}>
                {selectedMaritalStatus != ''
                  ? selectedMaritalStatus
                  : '-- Select --'}
              </Text>
              {maritalStatusDropdown ? (
                <AntDesign
                  name="caretup"
                  size={20}
                  color={color.redColor}
                  style={{paddingLeft: 10}}
                />
              ) : (
                <AntDesign
                  name="caretdown"
                  size={20}
                  color={color.redColor}
                  style={{paddingLeft: 10}}
                />
              )}
            </TouchableOpacity>
          </View>

          {maritalStatusDropdown ? (
            <View style={styles.dropdown}>
              <FlatList
                data={maritalStatus}
                renderItem={({item}) => {
                  return (
                    <Text
                      onPress={() => {
                        setSelectedMaritalStatus(item);
                        setMaritalStatusDropdown(false);
                      }}
                      style={styles.dropdownItem}>
                      {item}
                    </Text>
                  );
                }}
                keyExtractor={item => item.toString()}
                nestedScrollEnabled
              />
            </View>
          ) : null}

          {/* end */}

          <View style={[styles.cardMainDiv, {marginTop: 20}]}>
            <Text style={styles.textLabel}>Profession</Text>

            <FlatList
              style={styles.professionList}
              data={professions}
              horizontal
              renderItem={({item}) => {
                const isSelected = selectedItems.includes(item.label);
                return (
                  <TouchableOpacity
                    onPress={() => handleSelectItem(item.label)}>
                    <Text
                      style={[
                        styles.tagText,
                        isSelected && styles.activeTagText,
                      ]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              }}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.professionListContainer}
            />
          </View>

          <View style={styles.searchButtonContainer}>
            <RNButton onPress={handleSearch}>Search</RNButton>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
    paddingHorizontal: 20,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  mainSecondDiv: {
    marginBottom: '25%',
    marginTop: 10,
    margin: 5,
    elevation: 5,
    shadowColor: color.lightPinkShadow,
    backgroundColor: color.bgColor,
    borderRadius: 10,
    padding: 15,
  },
  cardMainDiv: {
    marginBottom: 20,
  },
  thumb: {
    width: 20,
    height: 20,
    backgroundColor: color.redColor,
    borderRadius: 10,
  },
  rail: {
    height: 2,
    backgroundColor: color.greyTertiary,
    borderRadius: 2,
  },
  railSelected: {
    height: 4,
    backgroundColor: color.redColor,
    borderRadius: 2,
  },
  label: {
    alignSelf: 'center',
    padding: 4,
    backgroundColor: color.redColor,
    color: 'white',
    borderRadius: 4,
  },
  notch: {
    width: 8,
    height: 8,
    backgroundColor: color.redColor,
    borderRadius: 4,
  },
  textLabel: {
    color: color.grey,
    marginBottom: 10,
    fontSize: 16,
  },
  textDesp: {
    color: color.textBlackColor,
    marginBottom: 10,
    fontSize: 16,
  },
  minMaxAge: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dropDowmMainDiv: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: color.greyTertiary,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 5,
  },
  dropdown: {
    backgroundColor: color.bgColor,
    shadowColor: color.grey,
    elevation: 4,
    borderRadius: 10,
    padding: 10,
    height: 200,
  },
  dropdownItem: {
    color: color.textBlackColor,
    padding: 10,
  },
  tagText: {
    color: color.textBlackColor,
    borderWidth: 1,
    borderColor: color.dotColor,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    fontSize: 16,
    marginRight: 10,
  },
  activeTagText: {
    backgroundColor: color.dotColor,
    color: color.textWhiteColor,
  },
  tagContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  professionList: {
    backgroundColor: color.greyTertiary,
    padding: 10,
    borderRadius: 5,
  },
  professionListContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchButtonContainer: {
    width: '40%',
    marginLeft: '30%',
  },
});
