import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DELIVERY_COLORS } from '../services/deliveryService';
import { PhoneCallButton } from './OrderSummary';

const CustomerDetails = ({
  name = 'Jordan M.',
  address = '418 Elizabeth St. Apt 3B',
  onCallPress,
  showCallButton = true,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.textCol}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.address}>{address}</Text>
      </View>
      {showCallButton ? <PhoneCallButton onPress={onCallPress} /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textCol: {
    flex: 1,
    paddingRight: 12,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 4,
  },
  address: {
    fontSize: 14,
    color: DELIVERY_COLORS.textPrimary,
  },
});

export default CustomerDetails;
