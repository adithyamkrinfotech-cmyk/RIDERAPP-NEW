import React from 'react';
import {
  Image,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { DELIVERY_COLORS } from '../services/deliveryService';
import { RestaurantBadge } from '../../dashboard/components/DeliveryOfferCard';

const PICKUP_REFERENCE = {
  width: 430,
  height: 419,
  phoneCrop: { left: 378, top: 220, width: 24, height: 24 },
};

export const BackChevron = ({
  color = DELIVERY_COLORS.textPrimary,
  size = 11,
}) => (
  <View
    style={{
      width: size,
      height: size,
      borderLeftWidth: 2.2,
      borderBottomWidth: 2.2,
      borderColor: color,
      transform: [{ rotate: '45deg' }],
    }}
  />
);

export const ForwardChevron = ({ color = DELIVERY_COLORS.white, size = 9 }) => (
  <View
    style={{
      width: size,
      height: size,
      borderTopWidth: 2,
      borderRightWidth: 2,
      borderColor: color,
      transform: [{ rotate: '45deg' }],
    }}
  />
);

export const CoralCheckCircle = ({ size = 28, checked = true }) => (
  <View
    style={[
      styles.checkCircle,
      {
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: checked
          ? DELIVERY_COLORS.coral
          : DELIVERY_COLORS.white,
        borderColor: checked ? DELIVERY_COLORS.coral : '#C5C9D0',
        borderWidth: checked ? 0 : 1.5,
      },
    ]}
  >
    {checked ? (
      <View
        style={{
          width: size * 0.42,
          height: size * 0.24,
          borderLeftWidth: 2.2,
          borderBottomWidth: 2.2,
          borderColor: DELIVERY_COLORS.white,
          transform: [{ rotate: '-45deg' }, { translateY: -1 }],
        }}
      />
    ) : null}
  </View>
);

export const PhoneCallButton = ({ onPress, style }) => {
  const { width } = useWindowDimensions();
  const scale = width / PICKUP_REFERENCE.width;

  return (
    <TouchableOpacity
      style={[styles.phoneBtn, style]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View
        style={[
          styles.phoneIconCrop,
          {
            width: PICKUP_REFERENCE.phoneCrop.width * scale,
            height: PICKUP_REFERENCE.phoneCrop.height * scale,
          },
        ]}
      >
        <Image
          source={require('../../../assets/module2/pickup-screen-reference.png')}
          style={[
            styles.phoneIconSheet,
            {
              width: PICKUP_REFERENCE.width * scale,
              height: PICKUP_REFERENCE.height * scale,
              left: -PICKUP_REFERENCE.phoneCrop.left * scale,
              top: -PICKUP_REFERENCE.phoneCrop.top * scale,
            },
          ]}
          resizeMode="stretch"
          pointerEvents="none"
        />
      </View>
    </TouchableOpacity>
  );
};

const OrderSummary = ({
  restaurantName = 'Starbucks',
  subtitle = '0.8 mi • 10 min est.',
  orderNumber = '#0000',
  brandType = 'starbucks',
  style,
}) => {
  return (
    <View style={[styles.summaryCard, style]}>
      <View style={styles.summaryTop}>
        <RestaurantBadge brandType={brandType} size={42} />
        <View style={styles.summaryTextCol}>
          <Text style={styles.restaurantTitle}>{restaurantName}</Text>
          <Text style={styles.restaurantSub}>{subtitle}</Text>
        </View>
      </View>
      <View style={styles.summaryDivider} />
      <Text style={styles.orderNumText}>Order {orderNumber}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  checkCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneIconCrop: {
    overflow: 'hidden',
  },
  phoneIconSheet: {
    position: 'absolute',
  },
  summaryCard: {
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.cardBorder,
    width: '100%',
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryTextCol: {
    marginLeft: 12,
    flex: 1,
  },
  restaurantTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
  },
  restaurantSub: {
    fontSize: 13,
    color: DELIVERY_COLORS.textSecondary,
    marginTop: 2,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: DELIVERY_COLORS.cardBorder,
    marginVertical: 12,
  },
  orderNumText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
  },
});

export default OrderSummary;
