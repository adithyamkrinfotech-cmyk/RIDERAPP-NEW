import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ROUTES } from '../../../navigation/navigationConfig';
import { DELIVERY_COLORS } from '../../delivery/services/deliveryService';
import { BackChevron } from '../../delivery/components/OrderSummary';
import EarningsSummary from '../components/EarningsSummary';
import { RestaurantBadge } from '../components/DeliveryOfferCard';
import {
  DASHBOARD_MOCK,
  acceptDeliveryOffer,
  declineDeliveryOffer,
} from '../services/dashboardService';

const OfferDetailsScreen = ({ navigation, route }) => {
  const offer = route?.params?.offer || DASHBOARD_MOCK.primaryOffer;

  const handleAccept = async () => {
    await acceptDeliveryOffer(offer.id);
    navigation.navigate(ROUTES.PICKUP);
  };

  const handleDecline = async () => {
    await declineDeliveryOffer(offer.id);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={DELIVERY_COLORS.peachBg}
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}>
          <BackChevron />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Offer Details</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Pay breakdown card */}
        <EarningsSummary
          basePay={offer.basePay || 3.25}
          peakPay={offer.peakPay || 1.5}
          customerTip={offer.customerTip || 5.0}
          total={offer.totalPay || 9.75}
          infoBannerText="Prepaid order – there’s nothing to collect from the customer."
        />

        {/* Route Card */}
        <View style={styles.routeCard}>
          <View style={styles.stopRow}>
            <RestaurantBadge brandType="starbucks" size={50} />
            <View style={styles.stopInfo}>
              <Text style={styles.stopTitle}>
                {offer.restaurantDisplayName || 'StarBucks'}
              </Text>
              <Text style={styles.stopSub}>
                {offer.restaurantAddress || '2140 Mission St'}{' '}
                <Text style={styles.coralDot}>•</Text>{' '}
                {offer.pickupDistance || '0.8 mi away'}
              </Text>
              <Text style={styles.stopMeta}>
                {offer.readyIn || 'Ready in about 8 min'}
              </Text>
            </View>
          </View>

          <View style={styles.dashedConnector} />

          <View style={styles.stopRow}>
            <View style={styles.homeIconCircle}>
              <View style={styles.homeRoof} />
              <View style={styles.homeBase} />
            </View>
            <View style={styles.stopInfo}>
              <Text style={styles.stopTitle}>
                {offer.dropOffArea || 'Noe Valley'}
              </Text>
              <Text style={styles.stopSub}>
                {offer.dropOffDistanceFromPickup || '3.4 mi from pickup'}
              </Text>
              <Text style={styles.stopMeta}>Exact address after pickup</Text>
            </View>
          </View>
        </View>

        {/* Order Card */}
        <View style={styles.orderCard}>
          <Text style={styles.orderLabel}>ORDER</Text>
          <Text style={styles.orderItemsText}>
            {offer.itemsCount || 3} Items{' '}
            <Text style={styles.coralDot}>•</Text> {offer.bagsCount || 1} bag{' '}
            <Text style={styles.coralDot}>•</Text>{' '}
            {offer.foodCategory || 'Hot Food'}
          </Text>
          <Text style={styles.proofHint}>
            {offer.proofRequired || 'Proof required: photo at drop off'}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom CTA bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.declineBtn}
          onPress={handleDecline}
          activeOpacity={0.8}>
          <Text style={styles.declineText}>Decline</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.acceptBtn}
          onPress={handleAccept}
          activeOpacity={0.85}>
          <Text style={styles.acceptText}>Accept</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: DELIVERY_COLORS.peachBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  backBtn: {
    padding: 6,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 20,
    gap: 14,
  },
  routeCard: {
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.cardBorder,
  },
  stopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stopInfo: {
    marginLeft: 14,
    flex: 1,
  },
  stopTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 2,
  },
  stopSub: {
    fontSize: 13,
    color: DELIVERY_COLORS.textSecondary,
    marginBottom: 2,
  },
  stopMeta: {
    fontSize: 13,
    color: DELIVERY_COLORS.textSecondary,
  },
  coralDot: {
    color: DELIVERY_COLORS.coral,
    fontWeight: '700',
  },
  dashedConnector: {
    height: 22,
    width: 1,
    borderLeftWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#C5C9D0',
    marginLeft: 24,
    marginVertical: 4,
  },
  homeIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeRoof: {
    width: 16,
    height: 10,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderColor: DELIVERY_COLORS.white,
    transform: [{ rotate: '45deg' }, { translateY: 3 }],
  },
  homeBase: {
    width: 16,
    height: 11,
    borderWidth: 2,
    borderTopWidth: 0,
    borderColor: DELIVERY_COLORS.white,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  orderCard: {
    backgroundColor: DELIVERY_COLORS.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.cardBorder,
  },
  orderLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: DELIVERY_COLORS.textSecondary,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  orderItemsText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 4,
  },
  proofHint: {
    fontSize: 13,
    color: DELIVERY_COLORS.textSecondary,
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: DELIVERY_COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: DELIVERY_COLORS.cardBorder,
  },
  declineBtn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: DELIVERY_COLORS.coralSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  declineText: {
    fontSize: 15,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
  },
  acceptBtn: {
    flex: 1.5,
    height: 46,
    borderRadius: 10,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
});

export default OfferDetailsScreen;
