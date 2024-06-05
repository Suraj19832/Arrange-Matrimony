import React from 'react';
import {Modal, Text, TouchableHighlight, View, StyleSheet} from 'react-native';
import {RNButton, RNText} from '../../../components';
import {color} from '../../../theme';

export const LogoutModal = ({visible, onClose, onLogout}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <RNText fontWeight={500} style={styles.modalText}>
            Are you sure you want to log out?
          </RNText>
          <View style={styles.buttonContainer}>
            <TouchableHighlight
              underlayColor={color.dotColor}
              style={{backgroundColor: color.buttonDColor1}}>
              <RNButton
                mainContainerStyle={{
                  borderWidth: 2,
                  borderColor: color.redColor,
                }}
                gradientColors={[color.bgColor, color.bgColor]}
                titleStyle={{color: color.textPrimaryColor}}
                onPress={onLogout}>
                Yes
              </RNButton>
            </TouchableHighlight>
            <View style={{marginLeft: 12}} />
            <TouchableHighlight underlayColor={color.dotColor}>
              <RNButton
                mainContainerStyle={{
                  borderWidth: 2,
                  borderColor: color.redColor,
                }}
                onPress={onClose}
                gradientColors={[color.bgColor, color.bgColor]}
                titleStyle={{color: color.textPrimaryColor}}>
                No
              </RNButton>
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
    marginTop: 20,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
    marginHorizontal: 10,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
});
