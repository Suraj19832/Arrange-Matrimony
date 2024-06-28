import { View, StyleSheet, ActivityIndicator } from 'react-native';
import React from 'react';
import { RNCard, RNText } from '../../../components';
import { Icon, Image } from '@rneui/themed';
import { color } from '../../../theme';
import IMAGE_URL from '../../../assets/images/exist_user.png';

export const MyProfileCard = ({ profileUrl, userId, name }) => {
  return (
    <View>
      <RNCard style={styles.container}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Image
            height={70}
            PlaceholderContent={<ActivityIndicator />}
            style={{
              borderRadius: 1000,
              // aspectRatio: 1 / 1,
              marginRight: 12,
              height: 60,
              width:60,
              objectFit:"contain",
              borderWidth:0.5
            }}
            source={
              profileUrl
                ? {
                  uri: profileUrl,
                }
                : IMAGE_URL
            }
          />
          <View style={{ flex: 1 }}>
            <RNText fontWeight={600} size={18}>
              {name}
            </RNText>
            <RNText
              fontWeight={600}
              size={12}
              style={{ color: color.textTertiaryColor }}>
              ID - {`${userId}`}
            </RNText>
            <View style={styles.premiumContainer}>
              <Icon
                name="crown"
                type="material-community"
                color={color.bgColor}
                size={14}
              />
              <RNText size={10} fontWeight={500} style={{ color: color.bgColor }}>
                Premium
              </RNText>
            </View>
          </View>
        </View>
      </RNCard>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: '84%',
    marginLeft:"8%",
    borderRadius: 30,
    paddingHorizontal: 10,
    minHeight: 80,
    marginTop: 25,
    paddingVertical: 10,
  },
  premiumContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: color.yellowTertiary,
    justifyContent: 'center',
    height: 20,
    width: 78,
    borderRadius: 10,
  },
});
