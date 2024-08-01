import { Image, StyleSheet, View } from 'react-native';
import React from 'react';
import { RNButton, RNCard, RNText } from '../../../components';
import { IMAGE_URL } from '../../../utils/urls';
import { color, fontFamilyAbel } from '../../../theme';
import { Icon } from '@rneui/themed';
import WeddingPlan from '../../../assets/images/indian_wedding_amico1.png';
import HeartShape from '../../../assets/images/heart_shape.png';
import { convertToUppercase } from '../../../utils/utils';
import { BackgroundImage } from '@rneui/base';

export const PlanCard = ({ data, HandleGetPlan, isCurrentPlan }) => {
  return (
    <View style={[styles.container]}>
      <RNCard style={{ borderRadius: 20 }}>
        <View style={[styles.innerContainer]}>
          <Image
            source={WeddingPlan}
            width={156}
            height={156}
            resizeMethod="contain"
            style={{ alignSelf: 'center' }}
          />
          <RNText
            size={20}
            style={{
              fontFamily: fontFamilyAbel[400],
              paddingVertical: 10,
              textAlign: 'center',
            }}>
            {convertToUppercase(data?.plan_name)}
          </RNText>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingHorizontal: 10,
            }}>
            <RNText
              size={14}
              style={{ fontFamily: fontFamilyAbel[400], color: color.dotColor }}>
              Registration Fees
            </RNText>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <RNText
                fontWeight={600}
                size={14}
                style={{ color: color.dotColor }}>
                Rs.
              </RNText>
              <RNText
                size={25}
                fontWeight={600}
                style={{ color: color.dotColor }}>
                {data?.amount}/-
              </RNText>
            </View>
          </View>
          <View style={styles.validityContainer}>
            <Icon
              name="check-circle"
              color={color.green}
              style={{ paddingRight: 10 }}
            />
            <RNText fontWeight={700} size={12}>
              Validity :{'  '}
            </RNText>
            <RNText
              fontWeight={400}
              size={12}
              style={{ color: color.textTertiaryColor }}>
              Lifetime
            </RNText>
          </View>
          <View style={styles.validityContainer}>
            <Icon
              name="check-circle"
              color={color.green}
              style={{ paddingRight: 10 }}
            />
            <RNText fontWeight={700} size={12}>
              Profile :{'  '}
            </RNText>
            <RNText
              fontWeight={400}
              size={12}
              width={"90%"}
              style={{ color: color.textTertiaryColor }}>
              Arrange Matrimony Website Ads
            </RNText>
          </View>
          <View style={styles.validityContainer}>
            <Icon
              name="check-circle"
              color={color.green}
              style={{ paddingRight: 10 }}
            />
            <RNText fontWeight={700} size={12}>
              App Access :{'  '}
            </RNText>
            <RNText
              fontWeight={400}
              size={12}
              style={{ color: color.textTertiaryColor }}>
              N/A
            </RNText>
          </View>
          <View
            style={{
              alignItems: 'center',
              marginTop: 14,
              marginBottom: 4,
            }}>
            <RNButton onPress={() => {
              if (!isCurrentPlan) {
                HandleGetPlan(data)
              }
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <RNText
                  fontWeight={500}
                  style={{ color: color.bgColor, paddingRight: 8 }}>
                  {isCurrentPlan ? "Active plan" : "Pay Now"}
                </RNText>
                <Image source={HeartShape} />
              </View>
            </RNButton>
          </View>
        </View>
      </RNCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '95%',
    alignSelf: 'center',
    marginVertical: 10,
    marginHorizontal: 5
  },
  innerContainer: {
    // alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  validityContainer: {
    flexDirection: 'row',
    marginHorizontal: 10,
    paddingBottom: 8,
    alignItems: 'center',
    marginVertical: 10,
    borderBottomWidth: 0.7,
    borderBottomColor: color.lightPink,
  },
});
