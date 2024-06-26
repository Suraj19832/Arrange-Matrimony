import React, { useState } from 'react';
import { Modal, Text, TouchableHighlight, View, StyleSheet } from 'react-native';
import { RNButton, RNText } from '../../../components';
import { color } from '../../../theme';

export const LogoutModal = ({ visible, onClose, onLogout }) => {
  const [isPressedYes, setIsPressedYes] = useState(false);
  const [isPressedNo, setIsPressedNo] = useState(false);

  const handleShowUnderlayYes = () => {
    setIsPressedYes(true);
  };
  const handleHideUnderlayYes = () => {
    setIsPressedYes(false);
  };
  const handleShowUnderlayNo = () => {
    setIsPressedNo(true);
  };

  const handleHideUnderlayNo = () => {
    setIsPressedNo(false);
  };
  const handleOnPress = () => {
    setIsPressedNo(false);
    setIsPressedYes(false);
  };
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <RNText fontWeight={500} style={styles.modalText}>
            Are You Sure You Want to
          </RNText>
          <RNText fontWeight={500} style={[styles.modalText, { marginBottom: 10 }]}>
            Log Out?
          </RNText>

          <View style={styles.buttonContainer}>
            <View style={{ marginLeft: 12 }} />
            <TouchableHighlight
              underlayColor={color.dotColor}
              style={{ ...styles.button }}
              onShowUnderlay={handleShowUnderlayYes}
              onHideUnderlay={handleHideUnderlayYes}
              onPress={() => {
                onLogout();
                handleOnPress();
              }}>
              <RNText
                fontWeight={500}
                style={[
                  styles.textStyle,
                  {
                    color: isPressedYes ? color.bgColor : color.dotColor,
                  },
                ]}>
                Yes
              </RNText>
            </TouchableHighlight>
            <TouchableHighlight
              underlayColor={color.dotColor}
              style={{ ...styles.button }}
              onShowUnderlay={handleShowUnderlayNo}
              onHideUnderlay={handleHideUnderlayNo}
              onPress={() => {
                onClose();
                handleOnPress();
              }}>
              <RNText
                fontWeight={500}
                style={[
                  styles.textStyle,
                  { color: isPressedNo ? color.bgColor : color.dotColor },
                ]}>
                No
              </RNText>
            </TouchableHighlight>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonContainer: {
    flexDirection: 'row',

    marginTop: 16,
  },
  button: {
    // padding: 10,
    borderRadius: 5,
    height: 34,
    minWidth: '36%',
    paddingHorizontal: 10,
    justifyContent: 'center',
    marginHorizontal: 10,
    borderWidth: 1,
    borderColor: color.dotColor,
  },
  textStyle: {
    textAlign: 'center',
    color: color.dotColor,
  },
  modalText: {
    marginBottom: 2,
    textAlign: 'center',
  },
});
