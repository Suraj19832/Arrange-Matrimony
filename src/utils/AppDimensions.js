import {Dimensions} from 'react-native';

const Height = Dimensions.get('screen').height;
const Width = Dimensions.get('screen').width;

export const AppDimensions = {
  boxHeight08: Height * 0.001,
  boxHeight10: Height * 0.01,
};
