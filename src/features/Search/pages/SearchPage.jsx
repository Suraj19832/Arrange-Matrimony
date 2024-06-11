import { Dimensions, FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { color } from '../../../theme';
import { Header, NormalButton, RNButton } from '../../../components';
import { useNavigation } from '@react-navigation/native';
import RangeSlider from 'rn-range-slider';
import { Search } from '../components';
import AntDesign from 'react-native-vector-icons/AntDesign';


const Height = Dimensions.get('screen').height;
const Width = Dimensions.get('screen').width;

const renderThumb = () => <View style={styles.thumb} />;
const renderRail = () => <View style={styles.rail} />;
const renderRailSelected = () => <View style={styles.railSelected} />;
const renderLabel = value => <Text style={styles.label}>{value}</Text>;
const renderNotch = () => <View style={styles.notch} />;

export const SearchPage = () => {
  const navigation = useNavigation()
  const [low, setLow] = useState(0);
  const [high, setHigh] = useState(100);
  const [showCastDropdown, setShowCastDropdown] = useState(false);
  const [showReligionDropdown, setShowReligionDropdown] = useState(false);
  const [selectedCaste, setSelectedCaste] = useState("");
  const [selectedReligion, setSelectedReligion] = useState("");
  const [casteList, setCasteList] = useState([
    {
      "id": "1",
      "name": "Mahayana"
    },
    {
      "id": "2",
      "name": "Nichiren Buddhism"
    },
    {
      "id": "3",
      "name": "Pure Land Buddhism"
    },
    {
      "id": "4",
      "name": "Tantrayana (Vajrayana Tibetan)"
    },
    {
      "id": "5",
      "name": "Theravada (Hinayana)"
    },
    {
      "id": "6",
      "name": "Tendai Buddhism (Japanese)"
    },
    {
      "id": "7",
      "name": "Zen Buddhism (China)"
    },
    {
      "id": "8",
      "name": "Others"
    }
  ]);
  const [religionList, setReligionList] = useState([
    {
      "id": "7",
      "name": "Hindu"
    },
    {
      "id": "1",
      "name": "Mormonism"
    },
    {
      "id": "2",
      "name": "Christianity"
    },
    {
      "id": "3",
      "name": "Catholicism"
    },
    {
      "id": "4",
      "name": "Judaism"
    },
    {
      "id": "5",
      "name": "Islam"
    },
    {
      "id": "6",
      "name": "Buddhism"
    },
    {
      "id": "8",
      "name": "Others"
    }
  ]);
  const [selectedItems, setSelectedItems] = useState([]);

  const handleSelectItem = (id) => {
    setSelectedItems((prevSelectedItems) => {
      if (prevSelectedItems.includes(id)) {
        return prevSelectedItems.filter((itemId) => itemId !== id);
      } else {
        return [...prevSelectedItems, id];
      }
    });
  };
  const professions = [
    { id: '1', label: 'Business' },
    { id: '2', label: 'Private' },
    { id: '3', label: 'Government' },
  ];
  const handleSearch = () => {
    navigation.navigate('SearchResultPage');
  }

  return (
    <View style={styles.container}>
      <Header title={'Search'} isBorderLine />
      <Search />
      <View style={styles?.mainSecondDiv}>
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

        <View style={[styles.cardMainDiv, { marginBottom: 5, marginTop: 20 }]}>
          <Text style={styles.textLabel}>Caste</Text>
          <TouchableOpacity style={styles.dropDowmMainDiv}
            onPress={() => {
              setShowCastDropdown(!showCastDropdown)
            }}
          >
            <Text style={[styles.textDesp, {
              marginBottom: 0
            }]}>{selectedCaste != "" ? selectedCaste : "-- Select --"}</Text>
            {showCastDropdown ? (
              <AntDesign
                name="caretup"
                size={20}
                color={color.redColor}
                style={{ paddingLeft: 10 }}
              />
            ) : (
              <AntDesign
                name="caretdown"
                size={20}
                color={color.redColor}
                style={{ paddingLeft: 10 }}
              />
            )}
          </TouchableOpacity>
        </View>
        {showCastDropdown ? (
          <View style={{
            backgroundColor: color.bgColor,
            shadowColor: color.grey,
            elevation: 4,
            borderRadius: 10,
            padding: 10,
            height: 200
          }}>
            <FlatList
              data={casteList}
              renderItem={({ item }) => {
                return (
                  <Text
                    onPress={() => {
                      setSelectedCaste(item?.name);
                      setShowCastDropdown(false)
                    }}
                    style={{
                      color: color.textBlackColor,
                      padding: 10
                    }}>{item?.name}</Text>
                )
              }}
            />
          </View>
        ) : null}

        <View style={[styles.cardMainDiv, { marginBottom: 5, marginTop: 20 }]}>
          <Text style={styles.textLabel}>Religion</Text>

          <TouchableOpacity
            onPress={() => {
              setShowReligionDropdown(!showReligionDropdown)
            }}
            style={styles.dropDowmMainDiv}>
            <Text style={[styles.textDesp, {
              marginBottom: 0
            }]}>{selectedReligion != "" ? selectedReligion : "-- Select --"}</Text>
            {showReligionDropdown ? (
              <AntDesign
                name="caretup"
                size={20}
                color={color.redColor}
                style={{ paddingLeft: 10 }}
              />
            ) : (
              <AntDesign
                name="caretdown"
                size={20}
                color={color.redColor}
                style={{ paddingLeft: 10 }}
              />
            )}
          </TouchableOpacity>
          {showReligionDropdown ? (
            <View style={{
              backgroundColor: color.bgColor,
              shadowColor: color.grey,
              elevation: 4,
              borderRadius: 10,
              padding: 10,
            }}>
              <FlatList
                style={{
                  height: 200
                }}
                data={religionList}
                renderItem={({ item }) => {
                  return (
                    <Text
                      onPress={() => {
                        setSelectedReligion(item?.name);
                        setShowReligionDropdown(false)
                      }}
                      style={{
                        color: color.textBlackColor,
                        padding: 10
                      }}>{item?.name}</Text>
                  )
                }}
              />
            </View>
          ) : null}
        </View>



        <View style={[styles.cardMainDiv, { marginTop: 20 }]}>
          <Text style={styles.textLabel}>Profession</Text>

          <FlatList
            data={professions}
            renderItem={({ item }) => {
              const isSelected = selectedItems.includes(item.id);
              return (
                <TouchableOpacity
                  onPress={() => handleSelectItem(item.id)}
                >
                  <Text style={[styles.tagText, isSelected && styles.activeTagText]}>{item.label}</Text>
                </TouchableOpacity>
              )
            }}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              flexDirection: "row",
              justifyContent: "space-between"
            }}
          />
        </View>

        <View>
          <RNButton onPress={handleSearch}>Send Response</RNButton>
        </View>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.bgColor,
    paddingHorizontal: 20,
  },
  mainSecondDiv: {
    marginTop: 40,
    elevation: 2,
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
    fontSize: 16
  },
  textDesp: {
    color: color.textBlackColor,
    marginBottom: 10,
    fontSize: 16
  },
  minMaxAge: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  dropDowmMainDiv: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: color.greyTertiary,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 5
  },
  tagText: {
    color: color.textBlackColor,
    borderWidth: 1,
    borderColor: color.dotColor,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    fontSize: 16
  },
  activeTagText: {
    backgroundColor: color.dotColor,
    color: color.textWhiteColor
  },
  tagContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
});
