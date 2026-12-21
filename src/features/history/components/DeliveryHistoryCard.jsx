import React from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';
import { EARNINGS_COLORS } from '../../earnings/services/earningsService';

const BRAND_CONFIG = {
  burgerking: {
    bg: '#F5EBDC',
    border: '#1A5296',
    image: require('../../../assets/images/burgerking-logo.png'),
  },
  dominos: {
    bg: '#006491',
    border: '#006491',
    image: require('../../../assets/images/dominos-logo.png'),
  },
  mcdonalds: {
    bg: '#DA291C',
    border: '#DA291C',
    image: require('../../../assets/images/mcdonalds-logo-transparent.png'),
  },
  subway: {
    bg: '#008C15',
    border: '#008C15',
    image: require('../../../assets/images/subway-logo.png'),
  },
  starbucks: {
    bg: '#00704A',
    border: '#00704A',
    image: require('../../../assets/module2/starbucks-logo.png'),
  },
};

const DeliveryHistoryCard = ({ item }) => {
  const brand = BRAND_CONFIG[item.brand] || BRAND_CONFIG.starbucks;

  return (
    <View style={styles.card}>
      <View
        style={[
          styles.logoCircle,
          { backgroundColor: brand.bg, borderColor: brand.border },
        ]}
      >
        <Image
          source={brand.image}
          style={styles.logoImage}
          resizeMode="contain"
          accessibilityLabel={`${item.restaurant} logo`}
        />
      </View>

      <View style={styles.infoCol}>
        <Text style={styles.restaurant}>{item.restaurant}</Text>
        <Text style={styles.address}>{item.address}</Text>
        <Text style={styles.orderId}>{item.orderId}</Text>
      </View>

      <Text style={styles.earning}>{item.earning}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
    marginBottom: 10,
  },
  logoCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  infoCol: {
    flex: 1,
    marginLeft: 12,
  },
  restaurant: {
    fontSize: 15,
    fontWeight: '600',
    color: EARNINGS_COLORS.textPrimary,
  },
  address: {
    fontSize: 12.5,
    color: EARNINGS_COLORS.textSecondary,
    marginTop: 2,
  },
  orderId: {
    fontSize: 12.5,
    color: EARNINGS_COLORS.textSecondary,
    marginTop: 2,
  },
  earning: {
    fontSize: 14.5,
    fontWeight: '700',
    color: EARNINGS_COLORS.textPrimary,
  },
});

export default DeliveryHistoryCard;
