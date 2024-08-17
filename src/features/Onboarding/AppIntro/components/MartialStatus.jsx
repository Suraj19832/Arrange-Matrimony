import {TouchableOpacity, TouchableWithoutFeedback, View} from 'react-native';
import {RNButton, RNCard, RNInput, RNText} from '../../../../components';
import {color, fontFamilyAbel} from '../../../../theme';
import {CheckBox, Icon} from '@rneui/themed';
import useMartialStatus from '../hooks/useMartialStatus';

export const MartialStatus = ({onPressNext}) => {
  const {selectedStatus, martialStatus, checkIsSelected, handleSelectedStatus} =
    useMartialStatus();
  return (
    <View>
      <RNCard>
        <View style={{paddingBottom: 20, marginHorizontal: 10}}>
          <RNText
            style={{
              fontFamily: fontFamilyAbel[400],
              color: color.redColor,
              fontSize: 30,
              textAlign: 'center',
              paddingVertical: 12,
            }}>
            Marital status
          </RNText>
          {martialStatus?.map(item => (
            <TouchableOpacity
              onPress={() => handleSelectedStatus(item.status)}
              activeOpacity={1}
              key={item.status}>
              <RNInput
                disabled={true}
                editable={false}
                leftIcon={
                  <CheckBox
                    size={16}
                    checkedIcon="dot-circle-o"
                    uncheckedIcon="circle-o"
                    checked={checkIsSelected(item.status)}
                    onPress={() => handleSelectedStatus(item.status)}
                    checkedColor={color.redColor}
                    uncheckedColor={color.redColor}
                    containerStyle={{
                      padding: 0,
                      margin: 0,
                    }}
                  />
                }
                placeholder={item.status}
              />
            </TouchableOpacity>
          ))}
          <View style={{width: '38%', alignSelf: 'center'}}>
            <RNButton
              disabled={selectedStatus === ''}
              onPress={onPressNext}
              buttonContainerStyle={{width: 200}}>
              Next
            </RNButton>
          </View>
        </View>
      </RNCard>
    </View>
  );
};
