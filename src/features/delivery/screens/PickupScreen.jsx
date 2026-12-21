import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ROUTES } from '../../../navigation/navigationConfig';
import { DELIVERY_COLORS, DELIVERY_MOCK } from '../services/deliveryService';
import DeliveryProgress, { MockMapView } from '../components/DeliveryProgress';
import { PhoneCallButton } from '../components/OrderSummary';

const PickupScreen = ({ navigation }) => {
  const [statusMessage, setStatusMessage] = useState(DELIVERY_MOCK.prepStatus);

  const handleOpenMaps = () => {
    const query = encodeURIComponent(
      `${DELIVERY_MOCK.restaurantName} ${DELIVERY_MOCK.restaurantAddress}`,
    );
    Linking.openURL(`https://maps.google.com/?q=${query}`).catch(() => {
      setStatusMessage('Opening route in Maps...');
    });
  };

  const handleCallRestaurant = () => {
    setStatusMessage('Calling Starbucks pickup counter...');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={DELIVERY_COLORS.mapBg}
      />

      {/* Full-screen Map with route */}
      <View style={styles.mapSection}>
        <MockMapView
          style={StyleSheet.absoluteFill}
          showRoute
          showDestinationPin
        />
      </View>

      {/* Bottom Pickup Sheet */}
      <View style={styles.bottomSheet}>
        <DeliveryProgress
          stepLabel={DELIVERY_MOCK.pickupStepLabel}
          etaText={DELIVERY_MOCK.pickupEta}
          distanceText={DELIVERY_MOCK.pickupDistance}
        />

        <Text style={styles.restaurantName}>
          {DELIVERY_MOCK.restaurantName}
        </Text>
        <Text style={styles.addressLine}>
          {DELIVERY_MOCK.restaurantAddress}{' '}
          <Text style={styles.coralDot}>•</Text> Order{' '}
          {DELIVERY_MOCK.orderNumber} for {DELIVERY_MOCK.customerName}
        </Text>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.mapsBtn}
            onPress={handleOpenMaps}
            activeOpacity={0.8}>
            <View style={styles.navArrow} />
            <Text style={styles.mapsBtnText}>Open in Maps</Text>
          </TouchableOpacity>
          <PhoneCallButton onPress={handleCallRestaurant} />
        </View>

        <View style={styles.prepPill}>
          <View style={styles.infoCircle}>
            <Text style={styles.infoLetter}>i</Text>
          </View>
          <Text style={styles.prepText}>{statusMessage}</Text>
        </View>

        <TouchableOpacity
          style={styles.arrivedBtn}
          onPress={() =>
            navigation.navigate(ROUTES.PICKUP_CONFIRMATION, { confirmed: false })
          }
          activeOpacity={0.85}>
          <Text style={styles.arrivedBtnText}>I’ve arrived</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: DELIVERY_COLORS.white,
  },
  mapSection: {
    flex: 1,
  },
  bottomSheet: {
    backgroundColor: DELIVERY_COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 16,
    marginTop: -18,
    elevation: 8,
  },
  restaurantName: {
    fontSize: 28,
    fontWeight: '800',
    color: DELIVERY_COLORS.textPrimary,
    marginTop: 14,
  },
  addressLine: {
    fontSize: 13.5,
    color: DELIVERY_COLORS.textPrimary,
    marginTop: 4,
    marginBottom: 16,
  },
  coralDot: {
    color: DELIVERY_COLORS.coral,
    fontWeight: '700',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  mapsBtn: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.coralSoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navArrow: {
    width: 11,
    height: 11,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: DELIVERY_COLORS.textPrimary,
    transform: [{ rotate: '45deg' }, { translateY: 1 }],
    marginRight: 10,
  },
  mapsBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
  },
  prepPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F1F3',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },
  infoCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: DELIVERY_COLORS.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  infoLetter: {
    fontSize: 10,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
  },
  prepText: {
    fontSize: 12.5,
    color: DELIVERY_COLORS.textPrimary,
    flex: 1,
  },
  arrivedBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrivedBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
});

export default PickupScreen;
